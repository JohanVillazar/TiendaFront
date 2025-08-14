import {
  Box, Button, FormControl, FormLabel, Input, Select,
  SimpleGrid, Heading, Table, Thead, Tbody, Tr, Th, Td,
  useToast, Text,
} from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import axios from 'axios'

const BranchManager = () => {
  const toast = useToast()
  const [branches, setBranches] = useState([])
  const [users, setUsers] = useState([])

  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
    managerId: ''
  })

  const fetchBranches = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/branch/listbranch', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      })
      setBranches(res.data)
    } catch (error) {
      console.error('Error al obtener sucursales:', error)
    }
  }

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/auth/users', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      })
      setUsers(res.data)
    } catch (error) {
      console.error('Error al obtener usuarios:', error)
    }
  }

  useEffect(() => {
    fetchBranches()
    fetchUsers()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:4000/api/branch/createbranch', form, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      })
      toast({
        title: 'Sucursal creada',
        description: res.data.message || 'Sucursal registrada con éxito',
        status: 'success',
        duration: 3000,
        isClosable: true,
      })
      setForm({ name: '', address: '', phone: '', managerId: '' })
      fetchBranches()
    } catch (error) {
      console.error(error)
      toast({
        title: 'Error',
        description: error.response?.data?.message || 'Error al crear sucursal',
        status: 'error',
        duration: 3000,
        isClosable: true,
      })
    }
  }

  return (
    <Box>
      <Heading size="lg" mb={4}>Gestión de Sucursales</Heading>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        
        {/* Formulario */}
        <Box bg="white" p={6} rounded="md" shadow="md">
          <Heading size="md" mb={4}>Crear nueva sucursal</Heading>
          <form onSubmit={handleSubmit}>
            <FormControl mb={4}>
              <FormLabel>Nombre</FormLabel>
              <Input name="name" value={form.name} onChange={handleChange} required />
            </FormControl>
            <FormControl mb={4}>
              <FormLabel>Dirección</FormLabel>
              <Input name="address" value={form.address} onChange={handleChange} />
            </FormControl>
            <FormControl mb={4}>
              <FormLabel>Teléfono</FormLabel>
              <Input name="phone" value={form.phone} onChange={handleChange} />
            </FormControl>
            <FormControl mb={4}>
              <FormLabel>Encargado</FormLabel>
              <Select name="managerId" value={form.managerId} onChange={handleChange}>
                <option value="">Seleccione un encargado</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>{u.username}</option>
                ))}
              </Select>
            </FormControl>
            <Button type="submit" colorScheme="purple" mt={2}>
              Crear sucursal
            </Button>
          </form>
        </Box>

        {/* Tabla */}
        <Box bg="white" p={6} rounded="md" shadow="md">
          <Heading size="md" mb={4}>Sucursales registradas</Heading>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>Nombre</Th>
                <Th>Dirección</Th>
                <Th>Teléfono</Th>
                <Th>Encargado</Th>
              </Tr>
            </Thead>
            <Tbody>
              {branches.map((b) => (
                <Tr key={b.id}>
                  <Td>{b.name}</Td>
                  <Td>{b.address}</Td>
                  <Td>{b.phone}</Td>
                  <Td>{b.manager?.username || 'Sin asignar'}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
          {branches.length === 0 && (
            <Text mt={4} color="gray.500">No hay sucursales registradas.</Text>
          )}
        </Box>
      </SimpleGrid>
    </Box>
  )
}

export default BranchManager
