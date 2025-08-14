import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  useToast,
} from "@chakra-ui/react";
import { useState, useEffect } from "react";
import axios from "axios";

const CreateBranchModal = ({ isOpen, onClose, managerId }) => {
  const toast = useToast();
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    managerId: managerId || "",
  });
  const [loading, setLoading] = useState(false);

  // Sync managerId if prop changes
  useEffect(() => {
    if (managerId) {
      setFormData((prev) => ({ ...prev, managerId }));
    }
  }, [managerId]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    const { name, address, phone, managerId } = formData;

    if (!name || !address || !phone || !managerId) {
      toast({
        title: "Todos los campos son obligatorios.",
        status: "warning",
        isClosable: true,
      });
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:4000/api/branch/createbranch", formData);
      toast({
        title: "Sucursal creada correctamente.",
        status: "success",
        isClosable: true,
      });
      onClose(); // Cerrar modal y redirigir
    } catch (error) {
      console.error("Error al crear sucursal:", error);
      toast({
        title: "Error al crear sucursal.",
        description: error.response?.data?.message || "Intenta nuevamente.",
        status: "error",
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Crear Sucursal Principal</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <FormControl mb={3} isRequired>
            <FormLabel>Nombre/Razon Social</FormLabel>
            <Input
              name="name"
              placeholder="El: Sucursal centro"
              value={formData.name}
              onChange={handleChange}
            />
          </FormControl>

          <FormControl mb={3} isRequired>
            <FormLabel>Dirección</FormLabel>
            <Input
              name="address"
              placeholder="Cra 10 #45-56"
              value={formData.address}
              onChange={handleChange}
            />
          </FormControl>

          <FormControl mb={3} isRequired>
            <FormLabel>Teléfono</FormLabel>
            <Input
              name="phone"
              placeholder="3101234567"
              value={formData.phone}
              onChange={handleChange}
            />
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button onClick={handleSubmit} colorScheme="purple" mr={3} isLoading={loading}>
            Guardar
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CreateBranchModal;
