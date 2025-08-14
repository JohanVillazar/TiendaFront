import {
  Box, VStack, Text, Accordion, AccordionItem, AccordionButton,
  AccordionPanel, AccordionIcon, Icon, HStack, Divider, Spacer, Button,
} from '@chakra-ui/react';
import {
  FiHome, FiBox, FiPlus, FiTrendingUp, FiAlertCircle, FiShoppingCart,
  FiClipboard, FiBarChart2, FiUsers, FiPackage, FiMap, FiFileText, FiUser, FiLogOut,FiShoppingBag
} from 'react-icons/fi';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {PiggyBank} from 'lucide-react'

const Sidebar = () => {
  const [userData, setUserData] = useState({
    username: '',
    lastName: '',
    role: '',
    branch: { name: '' }
  });

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUserData(JSON.parse(storedUser));
      } catch (err) {
        console.error('Error al parsear user:', err);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <Box w="260px" h="100vh" bg="white" borderRight="1px" borderColor="gray.200" p={5} position="fixed">
      {/* Logo */}
      <VStack align="start" spacing={0} mb={8}>
        <HStack>
          <Icon as={FiBox} boxSize={6} />
          <Box>
            <Text fontSize="lg" fontWeight="bold">Magnus</Text>
            <Text fontSize="sm" color="gray.500">Sistema POS</Text>
          </Box>
        </HStack>
      </VStack>

      {/* Navegación */}
      <VStack align="start" spacing={4}>
      
        <NavItem icon={FiHome} label="Dashboard" to="/dashboard" />

        <Accordion allowMultiple w="100%">
          {/* Inventario */}
          <AccordionItem border="none">
            <AccordionButton px={0} _hover={{ bg: 'purple.100' }}>
              <HStack flex="1" textAlign="left">
                <Icon as={FiBox} />
                <Text>Inventario</Text>
              </HStack>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pl={6}>
              <VStack align="start" spacing={2}>
                <NavItem icon={FiBox} label="Gestion de Categorias" to="/category-manager" small />
                <NavItem icon={FiPlus} label="Agregar Producto" to="/create-product" small />
                <NavItem icon={FiClipboard} label="Gestion de Inventario" to="/inventory" small />
                <NavItem icon={FiTrendingUp} label="Movimientos de Stock" to="/stock/movements" small />
               
              </VStack>
            </AccordionPanel>
          </AccordionItem>

           {/* Caja */}
          <AccordionItem border="none">
            <AccordionButton px={0} _hover={{ bg: 'purple.100' }}>
              <HStack flex="1" textAlign="left">
                <Icon as={FiShoppingBag} />
                <Text>Caja</Text>
              </HStack>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pl={6}>
              <VStack align="start" spacing={2}>
                <NavItem icon={FiClipboard} label="Gestion de Caja" to="/open-cash-register" small />
              </VStack>
            </AccordionPanel>
          </AccordionItem>



          {/* Ventas */}
          <AccordionItem border="none">
            <AccordionButton px={0} _hover={{ bg: 'purple.100' }}>
              <HStack flex="1" textAlign="left">
                <Icon as={FiShoppingCart} />
                <Text>Ventas</Text>
              </HStack>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pl={6}>
              <VStack align="start" spacing={2}>
                <NavItem icon={FiClipboard} label="Modulo de Venta" to="/point-of-sale" small />
                <NavItem icon={FiFileText} label="Reportes de Ventas" to="/sales/reports" small />
              </VStack>
            </AccordionPanel>
          </AccordionItem>

               {/* Compras */}
          <AccordionItem border="none">
            <AccordionButton px={0} _hover={{ bg: 'purple.100' }}>
              <HStack flex="1" textAlign="left">
                <Icon as={FiPackage} />
                <Text>Compras</Text>
              </HStack>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pl={6}>
              <VStack align="start" spacing={2}>
                <NavItem icon={FiClipboard} label="Modulo de Compra" to="/create-purchase" small />
                <NavItem icon={FiFileText} label="Lista de Compras" to="/purchases/list" small />
              </VStack>
            </AccordionPanel>
          </AccordionItem>


           {/* Suppliers */}
          <AccordionItem border="none">
            <AccordionButton px={0} _hover={{ bg: 'purple.100' }}>
              <HStack flex="1" textAlign="left">
                <Icon as={FiUsers} />
                <Text>Proveedores</Text>
              </HStack>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pl={6}>
              <VStack align="start" spacing={2}>
                <NavItem icon={FiClipboard} label="Gestion de Proveedores" to="/suppliers" small />
              
              </VStack>
            </AccordionPanel>
          </AccordionItem>



     

          {/* Sucursales */}
          <AccordionItem border="none">
            <AccordionButton px={0} _hover={{ bg: 'purple.100' }}>
              <HStack flex="1" textAlign="left">
                <Icon as={FiMap} />
                <Text>Sucursales</Text>
              </HStack>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pl={6}>
              <VStack align="start" spacing={2}>
                <NavItem icon={FiPlus} label="Crear Sucursal" to="/branch-manager" small />
              </VStack>
            </AccordionPanel>
          </AccordionItem>

          {/* Analítica */}
          <AccordionItem border="none">
            <AccordionButton px={0} _hover={{ bg: 'gray.100' }}>
              <HStack flex="1" textAlign="left">
                <Icon as={FiBarChart2} />
                <Text>Analítica</Text>
              </HStack>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pl={6}>
              <VStack align="start" spacing={2}>
                <NavItem icon={FiTrendingUp} label="Gráficas de Ventas" to="/analytics/sales" small />
                <NavItem icon={FiBox} label="Reportes de Inventario" to="/analytics/inventory" small />
                <NavItem icon={FiFileText} label="Reportes Financieros" to="/analytics/finance" small />
              </VStack>
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </VStack>

      <Spacer />
      <Divider my={6} />

      {/* Info de usuario + Logout */}
      <VStack align="start" spacing={3}>
        <HStack spacing={3}>
          <Icon as={FiUser} boxSize={5} />
          <Box>
            <Text fontSize="sm" fontWeight="bold">
              {userData.username} {userData.lastName}
            </Text>
            <Text fontSize="xs" color="gray.500">{userData.role}</Text>
            <Text fontSize="xs" color="gray.400">{userData.branch?.name}</Text>
          </Box>
        </HStack>

        <Button
          leftIcon={<FiLogOut />}
          colorScheme="red"
          size="sm"
          variant="ghost"
          onClick={handleLogout}
        >
          Cerrar sesión
        </Button>
      </VStack>
    </Box>
  );
};

const NavItem = ({ icon, label, to, small = false }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) navigate(to);
  };

  return (
    <HStack
      spacing={2}
      w="100%"
      px={small ? 0 : 2}
      py={1}
      _hover={{ bg: 'gray.100' }}
      borderRadius="md"
      cursor="pointer"
      onClick={handleClick}
    >
      <Icon as={icon} boxSize={small ? 4 : 5} />
      <Text fontSize={small ? 'sm' : 'md'}>{label}</Text>
    </HStack>
  );
};

export default Sidebar;
