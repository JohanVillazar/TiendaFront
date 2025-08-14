// src/pages/Inventory.jsx
import {
  Box,
  Flex,
  Heading,
  Text,
  Input,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Badge,
  IconButton,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  useColorModeValue,
} from '@chakra-ui/react'
import { useState, useEffect } from 'react'
import { SearchIcon } from '@chakra-ui/icons'
import { FiTrendingUp } from 'react-icons/fi'
import ProductActionsMenu from '../components/ProductActionsMenu'
import EditProductModal from '../components/EditProductModal'
import UpdateStockModal from '../components/UpdateStockModal'
import axios from 'axios'



const StatCard = ({ label, value, status }) => {
  let color = 'black'
  if (status === 'warning') color = 'orange.600'
  if (status === 'critical') color = 'red.700'

  return (
    <Stat
      p={4}
      shadow="lg"
      rounded="lg"
      bg="gray.50"
      border="1px"
      borderColor="purple.300"
    >
      <StatLabel>{label}</StatLabel>
      <StatNumber color={color}>{value}</StatNumber>
      <StatHelpText>
        <Flex align="center" gap={1}></Flex>
      </StatHelpText>
    </Stat>
  )
}

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [productToUpdate, setProductToUpdate] = useState(null);

  const fetchProducts = async () => {
    const branchId = localStorage.getItem('branchId');
    if (!branchId) {
      console.error('❌ No se encontró branchId en localStorage');
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`http://localhost:4000/api/products/liststock?branchId=${branchId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setProducts(res.data);
    } catch (error) {
      console.error('Error al obtener productos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedProduct(null);
  };

  const handleDeleteProduct = async (productId) => {
    const confirmDelete = window.confirm("¿Estás seguro que deseas eliminar este producto?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:4000/api/products/deleteproduct/${productId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error al eliminar producto");
      }

      alert("✅ Producto eliminado correctamente");
      fetchProducts(); // Recargar lista
    } catch (error) {
      console.error("❌ Error al eliminar producto:", error.message);
      alert("❌ Error al eliminar producto");
    }
  };

  const handleStock = (product) => {
    setProductToUpdate(product);
    setIsStockModalOpen(true);
  };

  const handleUpdatePrice = (product) => console.log('Actualizar precios:', product);

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.barcode.toLowerCase().includes(search.toLowerCase())
  );

  const totalStock = products.reduce((sum, p) => sum + parseFloat(p.stock || 0), 0);
  const lowStock = products.filter((p) => parseFloat(p.stock) < 5 && parseFloat(p.stock) > 1).length;
  const outOfStock = products.filter((p) => parseFloat(p.stock) === 0).length;
  const totalValue = products.reduce(
    (sum, p) => sum + parseFloat(p.stock || 0) * parseFloat(p.pricepuchase || 0),
    0
  );

  const getStatusBadge = (stock) => {
    const qty = parseFloat(stock);
    if (qty === 0) return <Badge colorScheme="red">Sin stock</Badge>;
    if (qty < 5) return <Badge colorScheme="yellow">Stock bajo</Badge>;
    return <Badge colorScheme="green">En stock</Badge>;
  };

  if (loading) return <Text>Cargando productos...</Text>;

  return (
    <Box>
      <Heading mb={2}>Gestión de Inventario</Heading>
      <Text mb={6} color="gray.600">
        Gestiona los productos, niveles de stock, alertas y precios.
      </Text>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4} mb={8}>
        <StatCard label="Total de productos" value={products.length} />
        <StatCard label="Stock bajo" value={lowStock} status="warning" />
        <StatCard label="Sin stock" value={outOfStock} status="critical" />
        <StatCard label="Valor del inventario" value={`$${totalValue.toLocaleString("es-CO")}`} />
      </SimpleGrid>

      <Box bg="white" rounded="xl" shadow="sm" p={6}>
        <Heading size="md" mb={2}>
          Inventario General
        </Heading>

        <Flex mb={4}>
          <Input
            placeholder="Busca por código o nombre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Flex>

        <Table variant="simple" size="sm">
          <Thead bg={useColorModeValue('gray.100', 'gray.700')}>
            <Tr>
              <Th>Producto</Th>
              <Th>Código</Th>
              <Th>Stock</Th>
              <Th>Precio compra</Th>
              <Th>Precio venta</Th>
              <Th>Margen</Th>
              <Th>Status</Th>
              <Th>Acciones</Th>
            </Tr>
          </Thead>
          <Tbody>
            {filtered.map((product) => {
              const purchase = parseFloat(product.pricepuchase);
              const sale = parseFloat(product.pricesold);
              const stock = parseFloat(product.stock || 0);
              const margin = ((sale - purchase) / purchase * 100).toFixed(1);

              return (
                <Tr key={product.id}>
                  <Td>
                    <Text fontWeight="bold">{product.name}</Text>
                    <Text fontSize="sm" color="gray.500">{product.description}</Text>
                  </Td>
                  <Td>{product.barcode}</Td>
                  <Td>{stock} unidades</Td>
                  <Td>${purchase.toFixed(2)}</Td>
                  <Td>${sale.toFixed(2)}</Td>
                  <Td color="green.600">{margin}%</Td>
                  <Td>{getStatusBadge(stock)}</Td>
                  <Td>
                    <ProductActionsMenu
                      onEdit={() => handleEdit(product)}
                      onModifyStock={() => handleStock(product)}
                      onUpdatePrices={() => handleUpdatePrice(product)}
                      onDelete={() => handleDeleteProduct(product.id)}
                    />
                  </Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      </Box>

      {selectedProduct && (
        <EditProductModal
          isOpen={isEditModalOpen}
          onClose={handleCloseEditModal}
          product={selectedProduct}
        />
      )}

      {productToUpdate && (
        <UpdateStockModal
          isOpen={isStockModalOpen}
          onClose={() => setIsStockModalOpen(false)}
          product={productToUpdate}
          onStockUpdated={() => {
            fetchProducts();
            setIsStockModalOpen(false);
            setProductToUpdate(null);
          }}
        />
      )}



    </Box>
  );
};

export default Inventory