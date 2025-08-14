import {
  Box, Heading, Text, Flex, Grid, VStack, FormControl,
  FormLabel, Input, Select, Textarea, Button, useToast
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import axios from 'axios'

const CreateProduct = () => {
  const [formData, setFormData] = useState({
    barcode: '',
    name: '',
    description: '',
    mesureunit: '',
    stock: 0,
    pricepuchase: '',
    pricesold: '',
    categoryId: '',
    supplierId: '',
  })

  const [categories, setCategories] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const toast = useToast()

  useEffect(() => {
    const token = localStorage.getItem('token')

    // Obtener categorías
    axios.get('http://localhost:4000/api/categories/list', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setCategories(res.data))
      .catch(err => console.error('Error cargando categorías:', err))

    // Obtener proveedores
    axios.get('http://localhost:4000/api/suppliers/list', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setSuppliers(res.data))
      .catch(err => console.error('Error cargando proveedores:', err))
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem('token')

      const payload = {
        barcode: formData.barcode,
        name: formData.name,
        description: formData.description,
        pricepuchase: parseFloat(formData.pricepuchase),
        pricesold: parseFloat(formData.pricesold),
        mesureunit: formData.mesureunit,
        stock: parseInt(formData.stock),
        categoryId: formData.categoryId,   // UUID string
        supplierId: formData.supplierId
      }

      console.log('🚀 Payload enviado al backend:', payload)

      await axios.post('http://localhost:4000/api/products/createproduct', payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      toast({
        title: 'Producto creado',
        description: 'El producto ha sido registrado exitosamente.',
        status: 'success',
        duration: 3000,
        isClosable: true
      })

      setFormData({
        barcode: '',
        name: '',
        description: '',
        mesureunit: '',
        stock: '',
        pricepuchase: '',
        pricesold: '',
        categoryId: '',
        supplierId: '',
      })
    } catch (error) {
      console.error('❌ Error al crear producto:', error.response?.data || error)

      toast({
        title: 'Error al crear producto',
        description: error.response?.data?.message || 'Ocurrió un error al guardar el producto.',
        status: 'error',
        duration: 3000,
        isClosable: true
      })
    }
  }

  return (
    <Box p={10}>
      <Heading size="lg" mb={2}>Agregar nuevo producto</Heading>
      <Text fontSize="md" color="gray.600" mb={6}>
        Crea un nuevo producto y agrégalo a tu inventario
      </Text>

      <Flex gap={6} flexWrap="wrap">
        {/* Información Básica */}
        <Box flex="1" p={5} bg="white" borderRadius="xl" boxShadow="md">
          <Heading size="md" mb={2}>Información Básica</Heading>
          <Text fontSize="sm" color="gray.500" mb={4}>Detalles básicos del producto</Text>

          <Grid templateColumns="repeat(2, 1fr)" gap={4}>
            <FormControl>
              <FormLabel>Código de barras</FormLabel>
              <Input name="barcode" placeholder="Digita o escanea el código" value={formData.barcode} onChange={handleChange} />
            </FormControl>
            <FormControl isRequired>
              <FormLabel>Nombre del producto</FormLabel>
              <Input name="name" placeholder="Ej: Arroz Diana" value={formData.name} onChange={handleChange} />
            </FormControl>
          </Grid>

          <FormControl mt={4}>
            <FormLabel>Descripción</FormLabel>
            <Textarea name="description" placeholder="Ej: Bolsa de 1 Kg" value={formData.description} onChange={handleChange} />
          </FormControl>

          <Grid templateColumns="repeat(2, 1fr)" gap={4} mt={4}>
            <FormControl isRequired>
              <FormLabel>Unidad de Medida</FormLabel>
              <Select name="mesureunit" placeholder="Selecciona unidad" value={formData.mesureunit} onChange={handleChange}>
                <option value="unit">Unidad</option>
                <option value="kg">Kilogramo</option>
                <option value="lt">Litro</option>
              </Select>
            </FormControl>
            <FormControl isRequired>
              <FormLabel>Cantidad a ingresar</FormLabel>
              <Input name="stock" type="number" value={formData.stock} onChange={handleChange} />
            </FormControl>
          </Grid>
        </Box>

        {/* Precios y Clasificación */}
        <VStack spacing={4} align="stretch" flex="1" minW="300px">
          <Box p={5} bg="white" borderRadius="md" boxShadow="md">
            <Heading size="md" mb={2}>Precios</Heading>
            <Text fontSize="sm" color="gray.500" mb={4}>Estipula precios del producto</Text>

            <FormControl isRequired>
              <FormLabel>Precio de compra</FormLabel>
              <Input name="pricepuchase" type="number" value={formData.pricepuchase} onChange={handleChange} />
            </FormControl>

            <FormControl mt={3} isRequired>
              <FormLabel>Precio de venta al público</FormLabel>
              <Input name="pricesold" type="number" value={formData.pricesold} onChange={handleChange} />
            </FormControl>
          </Box>

          <Box p={5} bg="white" borderRadius="md" boxShadow="md">
            <Heading size="md" mb={2}>Clasificación</Heading>
            <Text fontSize="sm" color="gray.500" mb={4}>Organiza el producto</Text>

            <FormControl isRequired>
              <FormLabel>Categoría</FormLabel>
              <Select name="categoryId" value={formData.categoryId} onChange={handleChange}>
                <option value="">Seleccione categoría</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </Select>
            </FormControl>

            <FormControl mt={3} isRequired>
              <FormLabel>Proveedor</FormLabel>
              <Select name="supplierId" value={formData.supplierId} onChange={handleChange}>
                <option value="">Seleccione proveedor</option>
                {suppliers.map((sup) => (
                  <option key={sup.id} value={sup.id}>{sup.name}</option>
                ))}
              </Select>
            </FormControl>
          </Box>
        </VStack>
      </Flex>

      {/* Botones de acción */}
      <Flex justify="flex-end" mt={10} gap={4}>
        <Button variant="outline">Cancelar</Button>
        <Button colorScheme="blue" onClick={handleSubmit}>Guardar</Button>
      </Flex>
    </Box>
  )
}

export default CreateProduct

