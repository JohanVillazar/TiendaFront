import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  useToast,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import axios from "axios";

const UpdateStockModal = ({ isOpen, onClose, product, onStockUpdated }) => {
  if (!product) return null;
  const [quantity, setQuantity] = useState("");
  const [reference, setReference] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const token = localStorage.getItem("token");

  const handleUpdateStock = async () => {
    if (!quantity || !reference) {
      toast({
        title: "Todos los campos son obligatorios",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setIsLoading(true);
      await axios.patch(
        `http://localhost:4000/api/products/${product.id}/stock`,
        { quantity: Number(quantity), reference },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      toast({
        title: "Stock actualizado",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      onClose();
      onStockUpdated(); // Para refrescar inventario
    } catch (error) {
      console.error("Error al actualizar stock:", error);
      toast({
        title: "Error al actualizar stock",
        description: error.response?.data?.message || "Intenta nuevamente",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Modificar Stock</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Text fontWeight="bold">Producto: {product.name}</Text>
          <Text mb={4}>Código de barras: {product.barcode}</Text>

          <FormControl mb={4}>
            <FormLabel>Cantidad (+ o -)</FormLabel>
            <Input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Ej. 10 o -5"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Referencia</FormLabel>
            <Input
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="Ej. Ajuste manual, compra, pérdida..."
            />
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button onClick={onClose} mr={3}>
            Cancelar
          </Button>
          <Button
            colorScheme="purple"
            isLoading={isLoading}
            onClick={handleUpdateStock}
          >
            Actualizar Stock
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default UpdateStockModal;
