// src/pages/Suppliers.jsx
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  SimpleGrid,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import axios from "axios";

const Suppliers = () => {
  const toast = useToast();
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    nit: "",
    contact: "",
    address: "",
    phone: "",
  });

  const token = localStorage.getItem("token");

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get("http://localhost:4000/api/suppliers/list", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSuppliers(response.data);
    } catch (error) {
      console.error("Error al obtener proveedores:", error);
      toast({
        title: "Error al cargar proveedores",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name) {
      return toast({
        title: "Nombre requerido",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
    }

    try {
      await axios.post(
        "http://localhost:4000/api/suppliers/create",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast({
        title: "Proveedor creado",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      setForm({ name: "", nit: "", contact: "", address: "", phone: "" });
      fetchSuppliers();
    } catch (error) {
      console.error("Error al crear proveedor:", error);
      toast({
        title: "Error",
        description: error.response?.data?.message || "No se pudo crear proveedor",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    }
  };

  return (
    <Box p={6}>
      <Text fontSize="2xl" fontWeight="bold" mb={6}>
        Gestión de Proveedores
      </Text>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
        {/* Formulario */}
        <Box p={4} bg="white" borderRadius="md" boxShadow="md">
          <Text fontSize="xl" mb={4} fontWeight="semibold">
            Crear Proveedor
          </Text>
          <VStack spacing={4}>
            <FormControl isRequired>
              <FormLabel>Nombre</FormLabel>
              <Input name="name" value={form.name} onChange={handleChange} />
            </FormControl>
            <FormControl>
              <FormLabel>NIT</FormLabel>
              <Input name="nit" value={form.nit} onChange={handleChange} />
            </FormControl>
            <FormControl>
              <FormLabel>Contacto</FormLabel>
              <Input name="contact" value={form.contact} onChange={handleChange} />
            </FormControl>
            <FormControl>
              <FormLabel>Dirección</FormLabel>
              <Input name="address" value={form.address} onChange={handleChange} />
            </FormControl>
            <FormControl>
              <FormLabel>Teléfono</FormLabel>
              <Input name="phone" value={form.phone} onChange={handleChange} />
            </FormControl>
            <Button colorScheme="purple" width="full" onClick={handleSubmit}>
              Guardar
            </Button>
          </VStack>
        </Box>

        {/* Lista de proveedores */}
        <Box p={4} bg="white" borderRadius="md" boxShadow="md">
          <Text fontSize="xl" mb={4} fontWeight="semibold">
            Proveedores Registrados
          </Text>
          <VStack spacing={3} align="stretch" maxH="500px" overflowY="auto">
            {suppliers.length === 0 ? (
              <Text>No hay proveedores registrados.</Text>
            ) : (
              suppliers.map((supplier) => (
                <Box
                  key={supplier.id}
                  p={3}
                  bg="white"
                  borderRadius="md"
                  border="1px solid #e2e8f0"
                >
                  <Text fontWeight="bold">{supplier.name}</Text>
                  <Text fontSize="sm">NIT: {supplier.nit || "—"}</Text>
                  <Text fontSize="sm">Contacto: {supplier.contact || "—"}</Text>
                  <Text fontSize="sm">Teléfono: {supplier.phone || "—"}</Text>
                </Box>
              ))
            )}
          </VStack>
        </Box>
      </SimpleGrid>
    </Box>
  );
};

export default Suppliers;
