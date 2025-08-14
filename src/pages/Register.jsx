import {
  Box, Button, Checkbox, Flex, FormControl, FormLabel, Heading, Input, Link, Stack,
  Text, useColorModeValue, Icon, HStack, useToast,useDisclosure
} from '@chakra-ui/react'
import { FaUserPlus } from 'react-icons/fa'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CreateBranchModal from '../components/CreateBranchModal' // Asegúrate de importar bien el modal
import axios from 'axios'

export default function Register() {
  const [username, setUsername] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newUserId, setNewUserId] = useState(null);
  const toast = useToast();
  const navigate = useNavigate();
  const { isOpen, onOpen, onClose } = useDisclosure();

  const checkBranchesAndOpenModal = async (userId) => {
    try {
      const res = await axios.get('http://localhost:4000/api/branch/listbranch');
      const branches = res.data || [];

      if (branches.length === 0) {
        setNewUserId(userId);
        onOpen(); // Abrimos el modal si no hay sucursales
      } else {
        toast({
          title: 'Cuenta creada exitosamente',
          description: 'Ahora puedes iniciar sesión',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
        navigate('/login');
      }
    } catch (err) {
      toast({
        title: 'Error al verificar sucursales',
        description: err.message,
        status: 'error',
        duration: 4000,
        isClosable: true,
      });
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:4000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, lastName, email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Error en el registro');
      }

      const data = await res.json();
      const userId = data?.user?.id;

      if (!userId) throw new Error('No se recibió el ID del usuario');

      await checkBranchesAndOpenModal(userId);
    } catch (err) {
      toast({
        title: 'Error al registrarse',
        description: err.message,
        status: 'error',
        duration: 4000,
        isClosable: true,
      });
    }
  };

  const handleBranchCreated = () => {
    toast({
      title: 'Sucursal creada correctamente',
      description: 'Ya puedes iniciar sesión',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
    onClose();
    navigate('/login');
  };

  return (
    <>
      <Flex minH="100vh" align="center" justify="center" bg={useColorModeValue('gray.50', 'gray.800')}>
        <Stack spacing={8} mx="auto" maxW="lg" py={12} px={6}>
          <Stack align="center">
            <Icon as={FaUserPlus} boxSize={12} color="orange.500" />
            <Heading fontSize="3xl" textAlign="center">Magnus Store</Heading>
            <Text fontSize="lg" color="gray.600">Crear Cuenta</Text>
          </Stack>
          <Box
            rounded="lg"
            bg={useColorModeValue('white', 'gray.700')}
            boxShadow="lg"
            p={8}
            as="form"
            onSubmit={handleRegister}
          >
            <Stack spacing={4}>
              <HStack spacing={4}>
                <FormControl id="username" isRequired>
                  <FormLabel>Nombre</FormLabel>
                  <Input
                    type="text"
                    placeholder="Pepito"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </FormControl>
                <FormControl id="lastName" isRequired>
                  <FormLabel>Apellido</FormLabel>
                  <Input
                    type="text"
                    placeholder="Perez"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </FormControl>
              </HStack>
              <FormControl id="email" isRequired>
                <FormLabel>Correo</FormLabel>
                <Input
                  type="email"
                  placeholder="pepitoperez@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </FormControl>
              <FormControl id="password" isRequired>
                <FormLabel>Contraseña</FormLabel>
                <Input
                  type="password"
                  placeholder="Contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Text fontSize="xs" color="gray.500" mt={1}>
                  La contraseña debe tener mínimo 8 caracteres
                </Text>
              </FormControl>

              <Stack spacing={5}>
                <Checkbox colorScheme="purple" defaultChecked>
                  Acepto los{' '}
                  <Link color="blue.500" href="#">Términos de Uso</Link> y{' '}
                  <Link color="blue.500" href="#">Política de Privacidad</Link>
                </Checkbox>
                <Button
                  type="submit"
                  bg="purple.600"
                  color="white"
                  _hover={{ bg: 'orange.700' }}
                  leftIcon={<FaUserPlus />}
                >
                  Crear Cuenta
                </Button>
                <Text fontSize="sm" textAlign="center">
                  ¿Ya tienes una cuenta?{' '}
                  <Link color="blue.500" href="/login">Inicia Sesión</Link>
                </Text>
              </Stack>
            </Stack>
          </Box>
        </Stack>
      </Flex>

      {/* Modal de creación de sucursal */}
      <CreateBranchModal
        isOpen={isOpen}
        onClose={onClose}
        managerId={newUserId}
        onCreated={handleBranchCreated}
      />
    </>
  );
}
