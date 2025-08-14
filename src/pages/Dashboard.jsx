import {
  Box, Button, Flex, Heading, Icon, SimpleGrid, Stat, StatLabel, StatNumber, StatHelpText,
  Text, VStack, HStack, Table, Thead, Tbody, Tr, Th, Td, Badge, Progress, Divider
} from '@chakra-ui/react'
import { FaBoxOpen, FaShoppingCart, FaChartLine, FaExclamationTriangle } from 'react-icons/fa'
import Layout from '../components/Layout'
import { useNavigate } from "react-router-dom";


const Dashboard = () => {
  const navigate = useNavigate();
  const orders = [
    { id: 'ORD-001', customer: 'Alice Johnson', branch: 'Main Store', amount: '$250.00', status: 'completed' },
    { id: 'ORD-002', customer: 'Bob Smith', branch: 'Branch A', amount: '$150.00', status: 'pending' },
    { id: 'ORD-003', customer: 'Carol Davis', branch: 'Main Store', amount: '$350.00', status: 'processing' },
    { id: 'ORD-004', customer: 'David Wilson', branch: 'Branch B', amount: '$450.00', status: 'completed' },
  ]

  const stockAlerts = [
    { name: 'Wireless Headphones', category: 'Electronics', current: 5, min: 20 },
    { name: 'USB Cables', category: 'Accessories', current: 8, min: 50 },
    { name: 'Phone Cases', category: 'Accessories', current: 12, min: 30 },
    { name: 'Bluetooth Speakers', category: 'Electronics', current: 3, min: 15 },
  ]

  return (
    
      <Box p={6}>
      <Flex justify="space-between" align="center" mb={6}>
        <Heading size="lg">Dashboard</Heading>
     
      </Flex>

      {/* KPIs */}
      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6} mb={8}>
        <StatCard label="Total Revenue" value="$45,231.89" icon={<FaChartLine />} help="+20.1% from last month" />
        <StatCard label="Total Prodcutos" value="2,350" icon={<FaBoxOpen />} help="+180 active products" />
        <StatCard label="Ventas de Hoy" value="573" icon={<FaShoppingCart />} help="+20↑ since yesterday" />
        <StatCard label="Prodcutos stock bajo" value="12" icon={<FaExclamationTriangle />} help="-3 need attention" />
      </SimpleGrid>

      {/* Quick Actions */}

      <Box mb={8}>
      <Heading size="md" mb={2}>Acciones Rápidas</Heading>
      <Text mb={4} color="gray.500">Operaciones usadas con frecuencia</Text>

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
        <ActionCard
          label="Módulo de Venta"
          icon={<FaShoppingCart />}
          onClick={() => navigate("/point-of-sale")}
        />
        <ActionCard
          label="Nuevo Producto"
          icon={<FaBoxOpen />}
          onClick={() => navigate("/create-product")}
        />
        <ActionCard
          label="Movimientos de Stock"
          icon={<FaChartLine />}
          onClick={() => navigate("/stock/movimientos")}
        />
        <ActionCard
          label="Generar Reportes"
          icon={<FaChartLine />}
          onClick={() => navigate("/reportes")}
        />
      </SimpleGrid>
    </Box>
  

  

      {/* Orders & Stock */}
      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        <Box>
          <Heading size="md" mb={2}>Recent Orders</Heading>
          <Text mb={4} color="gray.500">Latest customer orders across all branches</Text>
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Order ID</Th>
                <Th>Customer</Th>
                <Th>Amount</Th>
                <Th>Status</Th>
              </Tr>
            </Thead>
            <Tbody>
              {orders.map((order) => (
                <Tr key={order.id}>
                  <Td>{order.id}</Td>
                  <Td>
                    <Text fontWeight="bold">{order.customer}</Text>
                    <Text fontSize="sm" color="gray.500">{order.branch}</Text>
                  </Td>
                  <Td>{order.amount}</Td>
                  <Td>
                    <Badge colorScheme={
                      order.status === 'completed' ? 'green' :
                      order.status === 'pending' ? 'yellow' : 'blue'
                    }>
                      {order.status}
                    </Badge>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>

        <Box>
          <Heading size="md" mb={2}>Low Stock Alerts</Heading>
          <Text mb={4} color="gray.500">Items that need immediate attention</Text>
          {stockAlerts.map((item) => (
            <Box key={item.name} mb={4}>
              <Text fontWeight="bold">{item.name}</Text>
              <Text fontSize="sm" color="gray.500">{item.category}</Text>
              <Progress value={(item.current / item.min) * 100} size="sm" colorScheme="red" mt={1} />
              <Text fontSize="sm" mt={1}>{item.current} / {item.min} Current / Min</Text>
              <Divider mt={2} />
            </Box>
          ))}
        </Box>
      </SimpleGrid>
    </Box>
  )
}

const StatCard = ({ label, value, icon, help }) => (
  <Stat p={5} shadow="sm" border="1px" borderColor="orange.200" borderRadius="lg" bg="gray.50">
    <Flex justify="space-between">
      <Box>
        <StatLabel>{label}</StatLabel>
        <StatNumber>{value}</StatNumber>
        <StatHelpText>{help}</StatHelpText>
      </Box>
      <Icon as={icon.type} boxSize={6} color="purple.700" />
    </Flex>
  </Stat>
)

  const ActionCard = ({ label, desc, icon, onClick }) => (
  <Box
    p={5}
    shadow="sm"
    border="1px"
    borderColor="purple.200"
    borderRadius="lg"
    _hover={{ bg: "gray.50" }}
    cursor="pointer"
    onClick={onClick} // <-- ahora sí responde al click
  >
    <VStack spacing={2}>
      <Icon as={icon.type} boxSize={6} color="orange.600" />
      <Text fontWeight="semibold">{label}</Text>
      <Text fontSize="sm" color="gray.500" textAlign="center">
        {desc}
      </Text>
    </VStack>
  </Box>
);

export default Dashboard
