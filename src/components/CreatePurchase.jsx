import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Select,
  Table,
  Tbody,
  Td,
  Textarea,
  Th,
  Thead,
  Tr,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";

const CreatePurchase = () => {
  const toast = useToast();
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [barcode, setBarcode] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [pricePurchase, setPricePurchase] = useState("");
  const [purchaseProducts, setPurchaseProducts] = useState([]);
  const [form, setForm] = useState({
    supplierId: "",
    invoiceNumber: "",
    obvervation: "",
    tax: false,
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchSuppliers();
    fetchProducts();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/suppliers/list", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSuppliers(res.data);
    } catch (err) {
      console.error("Error al obtener proveedores:", err);
    }
  };

  const fetchProducts = async () => {
    const branchId = localStorage.getItem("branchId");
    try {
      const res = await axios.get("http://localhost:4000/api/products/liststock", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: { branchId },
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Error al obtener productos:", err);
    }
  };

  const handleAddProductByBarcode = (e) => {
    if (e.key === "Enter") {
      const found = products.find((p) => p.barcode === barcode.trim());

      if (!found) {
        toast({
          title: "Producto no encontrado",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
        setBarcode("");
        return;
      }

      const exists = purchaseProducts.find((item) => item.productId === found.id);
      if (exists) {
        toast({
          title: "Producto ya agregado",
          status: "warning",
          duration: 2000,
          isClosable: true,
        });
        setBarcode("");
        return;
      }

      setPurchaseProducts([
        ...purchaseProducts,
        {
          productId: found.id,
          name: found.name,
          quantity: parseInt(quantity),
          pricePurchase: parseFloat(pricePurchase) || found.pricePurchase || 0,
          subtotal:
            (parseFloat(pricePurchase) || found.pricePurchase || 0) *
            parseInt(quantity),
        },
      ]);

      setBarcode("");
      setQuantity(1);
      setPricePurchase("");
    }
  };

  const handleRemoveProduct = (index) => {
    const updated = [...purchaseProducts];
    updated.splice(index, 1);
    setPurchaseProducts(updated);
  };

  const total = purchaseProducts.reduce((acc, item) => acc + item.subtotal, 0);
  const taxAmount = form.tax ? total * 0.19 : 0;
  const finalTotal = total + taxAmount;


 const handleSubmit = async () => {
  console.log("Datos a enviar:", form); // ✅ Muestra todo el form
  console.log("SupplierId enviado:", form.supplierId); // ✅ Muestra solo el ID

  if (!form.supplierId || purchaseProducts.length === 0) {
    return toast({
      title: "Datos incompletos",
      description: "Selecciona proveedor y al menos un producto",
      status: "error",
      duration: 3000,
      isClosable: true,
    });
  }

  const taxValue = form.tax ? total * 0.19 : 0;
  const finalTotalValue = total + taxValue;

  try {
    const res = await axios.post(
      "http://localhost:4000/api/purchase/purchasecreate",
      {
        supplierId: form.supplierId, // ✅ UUID string sin parseInt
        invoiceNumber: form.invoiceNumber,
        obvervation: form.obvervation,
        tax: parseFloat(taxValue.toFixed(2)),
        total: parseFloat(finalTotalValue.toFixed(2)),
        products: purchaseProducts.map((p) => ({
          productId: p.productId,
          quantity: parseFloat(p.quantity),
          pricePurchase: parseFloat(p.pricePurchase),
        })),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast({
      title: "Compra registrada",
      description: res.data.message,
      status: "success",
      duration: 3000,
      isClosable: true,
    });

    // Reset form
    setForm({ supplierId: "", invoiceNumber: "", obvervation: "", tax: false });
    setPurchaseProducts([]);
  } catch (err) {
    console.error(err);
    toast({
      title: "Error al registrar compra",
      description: err.response?.data?.message || "Error inesperado",
      status: "error",
      duration: 3000,
      isClosable: true,
    });
  }
};



  return (
    <Flex p={4} gap={6} direction={{ base: "column", md: "row" }}>
      {/* Columna izquierda - Formulario */}
      <Box flex={1} bg="white" p={4} borderRadius="md" shadow="md">

        <FormControl mb={3}>
          <FormLabel>Proveedor</FormLabel>
          <Select
            name="supplierId"
            value={form.supplierId}
            onChange={(e) => setForm({ ...form, supplierId: e.target.value })}
          >
            <option value="">Selecciona proveedor</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </Select>
        </FormControl>

     

        <FormControl mb={3}>
          <FormLabel>Factura</FormLabel>
          <Input
            name="invoiceNumber"
            value={form.invoiceNumber}
            onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })}
          />
        </FormControl>

        <FormControl mb={3}>
          <FormLabel>Observación</FormLabel>
          <Textarea
            name="obvervation"
            value={form.obvervation}
            onChange={(e) => setForm({ ...form, obvervation: e.target.value })}
          />
        </FormControl>

        <Checkbox
          isChecked={form.tax}
          onChange={(e) => setForm({ ...form, tax: e.target.checked })}
          mb={4}
        >
          Aplicar IVA (19%)
        </Checkbox>

        <FormControl mb={3}>
          <FormLabel>Buscar producto por código de barras</FormLabel>
          <Input
            placeholder="Escanear o ingresar código de barras"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            onKeyDown={handleAddProductByBarcode}
          />
        </FormControl>

        <Flex gap={3} mb={3}>
          <Input
            placeholder="Cantidad"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <Input
            placeholder="Precio"
            type="number"
            value={pricePurchase}
            onChange={(e) => setPricePurchase(e.target.value)}
          />
        </Flex>
      </Box>

      {/* Columna derecha - Productos agregados */}
      <Box flex={1} bg="white" p={4} borderRadius="md" shadow="md">
        <Table size="sm">
          <Thead>
            <Tr>
              <Th>Producto</Th>
              <Th>Cantidad</Th>
              <Th>Precio</Th>
              <Th>Subtotal</Th>
              <Th></Th>
            </Tr>
          </Thead>
          <Tbody>
            {purchaseProducts.map((item, idx) => (
              <Tr key={idx}>
                <Td>{item.name}</Td>
                <Td>{item.quantity}</Td>
                <Td>{item.pricePurchase}</Td>
                <Td>{item.subtotal.toFixed(2)}</Td>
                <Td>
                  <Button
                    size="xs"
                    colorScheme="red"
                    onClick={() => handleRemoveProduct(idx)}
                  >
                    Eliminar
                  </Button>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>

        <Box mt={4} fontWeight="bold">
          Subtotal: ${total.toFixed(2)} <br />
          IVA: ${taxAmount.toFixed(2)} <br />
          Total: ${finalTotal.toFixed(2)}
        </Box>

        <Button
          mt={4}
          colorScheme="green"
          onClick={handleSubmit}
          isDisabled={purchaseProducts.length === 0}
        >
          Registrar Compra
        </Button>
      </Box>
    </Flex>
  );
};

export default CreatePurchase;

