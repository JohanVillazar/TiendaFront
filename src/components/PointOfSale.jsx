import {
  Box, Flex, Heading, Text, Input, Badge, SimpleGrid, VStack, Divider, Button,
  useColorModeValue, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton,
  ModalBody, ModalFooter, Switch, FormControl, FormLabel
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import axios from 'axios';

const PointOfSale = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [applyTax, setApplyTax] = useState(false);
  const [amountReceived, setAmountReceived] = useState('');
  const [change, setChange] = useState(0);

  const branchId = localStorage.getItem('branchId');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(`http://localhost:4000/api/products/liststock?branchId=${branchId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setProducts(data);
      } catch (error) {
        console.error('Error al obtener productos:', error);
      }
    };

    fetchProducts();
  }, [branchId]);

  const handleAddToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const subtotal = cart.reduce((acc, item) => acc + item.quantity * parseFloat(item.pricesold), 0);
  const tax = applyTax ? subtotal * 0.19 : 0;
  const total = subtotal + tax;

  const bg = useColorModeValue('gray.50', 'gray.800');

  const handleOpenModal = () => {
    if (cart.length === 0) return;
    setIsModalOpen(true);
  };

  const handleAmountReceivedChange = (e) => {
    const value = parseFloat(e.target.value) || 0;
    setAmountReceived(value);
    setChange(value - total);
  };

  const handleConfirmSale = async () => {
  const salePayload = {
    clientName: 'Cliente Genérico', 
    applyTax,
    products: cart.map(item => ({
      productId: item.id,
      quantity: item.quantity
    }))
  };

  try {
    const { data } = await axios.post('http://localhost:4000/api/sales/salescreate', salePayload, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      }
    });

    console.log('Venta registrada:', data);
    // 🔁 Resetear estado
    setCart([]);
    setAmountReceived('');
    setChange(0);
    setIsModalOpen(false);
    // 🚀 Aquí podrías mostrar un toast o notificación de éxito
  } catch (error) {
    console.error('Error al confirmar venta:', error);
    // ❗️ Aquí podrías mostrar un toast o alerta de error
  }
};






  return (
    <Flex p={6} gap={6} bg={bg} minH="100vh">
      {/* Sección de productos */}
      <Box flex="3">
        <Heading size="lg" mb={2}>Punto de venta</Heading>
        <Text mb={4}>Selecciona los productos a vender</Text>

        <Box mb={4}>
          <Input
            placeholder="Escanea el código de barras o busca por nombre"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>

        <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={4}>
          {products
            .filter((p) =>
              p.name.toLowerCase().includes(search.toLowerCase()) ||
              p.barcode.toLowerCase().includes(search.toLowerCase())
            )
            .map((product) => (
              <Box
                key={product.id}
                borderWidth="1px"
                borderRadius="lg"
                p={2}
                bg="white"
                shadow="sm"
                _hover={{ shadow: 'lg', cursor: 'pointer' }}
                onClick={() => handleAddToCart(product)}
              >
                <Badge
                  colorScheme={product.stock === 0 ? 'red' : product.stock < 5 ? 'orange' : 'green'}
                  borderRadius="full"
                  px={2}
                  fontSize="0.60em"
                >
                  {product.stock === 0 ? 'Sin stock' : `${product.stock} en stock`}
                </Badge>

                <Text fontWeight="bold">{product.name}</Text>
                <Text fontSize="sm" color="gray.500">#{product.barcode}</Text>
                <Text mt={2} fontWeight="bold" color="purple.500">
                  ${parseFloat(product.pricesold).toFixed(2)}
                </Text>
              </Box>
            ))}
        </SimpleGrid>
      </Box>

      {/* Sección de carrito */}
      <Box flex="1" bg="white" p={4} borderRadius="md" shadow="md" maxW="sm">
        <Heading size="md" mb={4}>Venta actual:</Heading>

        {cart.length === 0 ? (
          <Text>No hay productos en el carrito</Text>
        ) : (
          <VStack align="stretch" spacing={2} mb={4}>
            {cart.map((item) => (
              <Flex key={item.id} justify="space-between">
                <Text>{item.name} x{item.quantity}</Text>
                <Text>${(item.quantity * parseFloat(item.pricesold)).toFixed(2)}</Text>
              </Flex>
            ))}
          </VStack>
        )}

        <Divider my={3} />

        <VStack align="stretch" spacing={1}>
          <Flex justify="space-between">
            <Text>Subtotal:</Text>
            <Text>${subtotal.toFixed(2)}</Text>
          </Flex>

          <Flex justify="space-between">
            <Text>I.V.A (19%):</Text>
            <Text>${tax.toFixed(2)}</Text>
          </Flex>

          <Flex justify="space-between" fontWeight="bold">
            <Text>Total:</Text>
            <Text color="green.500">${total.toFixed(2)}</Text>
          </Flex>
        </VStack>

        <FormControl display="flex" alignItems="center" mt={3}>
          <FormLabel htmlFor="tax" mb="0">
            Aplicar IVA
          </FormLabel>
          <Switch id="tax" isChecked={applyTax} onChange={() => setApplyTax(!applyTax)} />
        </FormControl>

        <Button colorScheme="purple" mt={4} width="100%" onClick={handleOpenModal}>
          Procesar Venta
        </Button>
      </Box>

      {/* Modal de confirmación */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Confirmar Venta</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack align="stretch" spacing={2}>
              <Flex justify="space-between">
                <Text>Subtotal:</Text>
                <Text>${subtotal.toFixed(2)}</Text>
              </Flex>
              <Flex justify="space-between">
                <Text>IVA:</Text>
                <Text>${tax.toFixed(2)}</Text>
              </Flex>
              <Flex justify="space-between" fontWeight="bold">
                <Text>Total:</Text>
                <Text>${total.toFixed(2)}</Text>
              </Flex>

              <FormControl mt={4}>
                <FormLabel>Cantidad recibida</FormLabel>
                <Input
                  type="number"
                  value={amountReceived}
                  onChange={handleAmountReceivedChange}
                  placeholder="Ej: 50000"
                />
              </FormControl>

              <Flex justify="space-between">
                <Text>Cambio:</Text>
                <Text color={change < 0 ? 'red.500' : 'green.600'} fontWeight="bold">
                  ${change.toFixed(2)}
                </Text>
              </Flex>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button colorScheme="purple" isDisabled={change < 0} onClick={handleConfirmSale}>
              Confirmar Venta
            </Button>


          </ModalFooter>
        </ModalContent>
      </Modal>
    </Flex>
  );
};

export default PointOfSale;

