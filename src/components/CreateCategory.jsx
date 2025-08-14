import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Heading,
  SimpleGrid,
  useToast,
  VStack,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Text,
  useColorModeValue,
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import axios from 'axios'

const CategoryManager = () => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [categories, setCategories] = useState([])
  const toast = useToast()

  const fetchCategories = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/categories/list', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      setCategories(res.data)
    } catch (error) {
      console.error('Error al obtener categorías:', error)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name) {
      toast({
        title: 'Nombre requerido',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      })
      return
    }

    try {
      await axios.post(
        'http://localhost:4000/api/categories/create',
        { name, description },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      )

      toast({
        title: 'Categoría creada',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })

      setName('')
      setDescription('')
      fetchCategories()
    } catch (error) {
      console.error('Error al crear categoría:', error)
      toast({
        title: 'Error al crear categoría',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
    }
  }

  return (
    <Box>
      <Heading mb={4}>Gestión de Categorías</Heading>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
        {/* Formulario */}
        <Box bg="white" p={6} rounded="md" shadow="sm">
          <Heading size="md" mb={4}>
            Crear nueva categoría
          </Heading>
          <form onSubmit={handleSubmit}>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Nombre</FormLabel>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nombre de la categoría"
                />
              </FormControl>
              <FormControl>
                <FormLabel>Descripción</FormLabel>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Descripción (opcional)"
                />
              </FormControl>
              <Button type="submit" colorScheme="purple" width="full">
                Crear categoría
              </Button>
            </VStack>
          </form>
        </Box>

        {/* Lista de categorías */}
        <Box bg="white" p={6} rounded="md" shadow="sm">
          <Heading size="md" mb={4}>
            Categorías registradas
          </Heading>
          <Table size="sm">
            <Thead bg={useColorModeValue('gray.100', 'gray.700')}>
              <Tr>
                <Th>Nombre</Th>
                <Th>Descripción</Th>
              </Tr>
            </Thead>
            <Tbody>
              {categories.map((cat) => (
                <Tr key={cat.id}>
                  <Td>{cat.name}</Td>
                  <Td>{cat.description || '-'}</Td>
                </Tr>
              ))}
              {categories.length === 0 && (
                <Tr>
                  <Td colSpan={2}>
                    <Text textAlign="center" color="gray.500">
                      No hay categorías registradas.
                    </Text>
                  </Td>
                </Tr>
              )}
            </Tbody>
          </Table>
        </Box>
      </SimpleGrid>
    </Box>
  )
}

export default CategoryManager
