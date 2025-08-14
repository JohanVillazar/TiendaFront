import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Icon,
  Input,
  Select,
  Stack,
  Text,
  useColorModeValue,
} from '@chakra-ui/react';
import { FiLock, FiMail, FiMapPin } from 'react-icons/fi';
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@chakra-ui/react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [branches, setBranches] = useState([])
  const [selectedBranch, setSelectedBranch] = useState('')
  const toast = useToast()
  const navigate = useNavigate()

  // Traer sucursales al cargar el componente
  useEffect(() => {
    const fetchBranches = async () => {
      try {
        const res = await fetch('http://localhost:4000/api/branch/listbranch')
        if (!res.ok) throw new Error('Error al cargar sucursales')
        const data = await res.json()
        setBranches(data)
      } catch (err) {
        toast({
          title: 'Error al obtener sucursales',
          description: err.message,
          status: 'error',
          duration: 3000,
          isClosable: true
        })
      }
    }

    fetchBranches()
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!selectedBranch) {
      toast({
        title: 'Debes seleccionar una sucursal',
        status: 'warning',
        duration: 3000,
        isClosable: true
      })
      return
    }

    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, branchId: selectedBranch }),
      })

      if (!res.ok) throw new Error('Credenciales inválidas')

      const data = await res.json()
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('username', JSON.stringify(data.user))

      localStorage.setItem('branchId', selectedBranch)

      toast({
        title: 'Inicio de sesión exitoso',
        status: 'success',
        duration: 2000,
        isClosable: true
      })

      navigate('/dashboard')
    } catch (err) {
      toast({
        title: 'Error de inicio de sesión',
        description: err.message,
        status: 'error',
        duration: 3000,
        isClosable: true
      })
    }
  }

  return (
    <Flex minH="100vh" align="center" justify="center" bg={useColorModeValue('gray.50', 'gray.800')}>
      <Stack spacing={8} mx="auto" w="full" maxW="md" py={12} px={6}>
        <Stack align="center">
          <Flex
            w={16}
            h={16}
            align="center"
            justify="center"
            bg="orange.500"
            color="white"
            rounded="full"
            fontSize="2xl"
          >
            <Icon as={FiLock} boxSize={6} />
          </Flex>
          <Heading fontSize="2xl">Magnus Store</Heading>
          <Text fontSize="sm" color="gray.600">Ingreso al Sistema</Text>
        </Stack>

        <Box rounded="lg" bg="white" boxShadow="lg" p={8} as="form" onSubmit={handleLogin}>
          <Stack spacing={4}>
            <Heading fontSize="lg" textAlign="center">Bienvenido</Heading>
            <Text fontSize="sm" color="gray.500" textAlign="center">Ingresa con tu cuenta para continuar</Text>

            <FormControl id="email" isRequired>
              <FormLabel>Correo</FormLabel>
              <Input
                type="email"
                placeholder="alguien@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormControl>

            <FormControl id="password" isRequired>
              <FormLabel>Contraseña</FormLabel>
              <Input
                type="password"
                placeholder="Tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </FormControl>

            <FormControl id="branch" isRequired>
              <FormLabel>Selecciona una Sucursal</FormLabel>
              <Select
                icon={<FiMapPin />}
                placeholder="Elige una sucursal"
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
              >
                {branches.map(branch => (
                  <option key={branch.id} value={branch.id}>{branch.name}</option>
                ))}
              </Select>
            </FormControl>

            <Stack direction="row" justify="space-between" align="center">
              <Checkbox>Recuérdame</Checkbox>
              <Text fontSize="sm" color="blue.500" cursor="pointer">¿Olvidaste la contraseña?</Text>
            </Stack>

            <Button type="submit" bg="purple.600" color="white" _hover={{ bg: 'orange.600' }}>
              Ingresar
            </Button>
          </Stack>
        </Box>

        <Text fontSize="xs" color="gray.400" textAlign="center">
          © 2024 Magnus Store. Versión 1.0.0
        </Text>
      </Stack>
    </Flex>
  )
}

export default Login