import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Text,
  VStack,
  Heading,
  InputGroup,
  InputLeftElement,
  Center,
  Icon,
  useToast,
} from "@chakra-ui/react";
import { FaDollarSign, FaRegClipboard } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const OpenCashRegister = () => {
  const [operatorName, setOperatorName] = useState("");
  const [initialAmount, setInitialAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("username"); // Contiene JSON stringificado
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setOperatorName(parsedUser.username); // Muestra nombre del operador
      } catch (error) {
        console.error("Error al parsear el usuario:", error);
      }
    }
  }, []);

  const handleOpenRegister = async () => {
    const storedUser = localStorage.getItem("username");
    const token = localStorage.getItem("token");

    if (!storedUser) {
      toast({
        title: "Usuario no encontrado",
        description: "No se encontró el usuario en localStorage",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const user = JSON.parse(storedUser);
    const userId = user.id;

    if (!userId || !initialAmount || Number(initialAmount) <= 0) {
      toast({
        title: "Datos inválidos",
        description: "Asegúrate de ingresar un monto válido.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:4000/api/cashregister/open", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId,
          initialAmount: parseFloat(initialAmount),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Error al abrir la caja");
      }

      toast({
        title: "Caja abierta",
        description: data.message,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      localStorage.setItem("cashRegisterOpened", "true");
      localStorage.setItem("cashInitialAmount", parseFloat(initialAmount));
      localStorage.setItem("cashOperator", operatorName);
      navigate("/cash-movement");

      // Aquí puedes redirigir o actualizar el estado global si lo deseas
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };


  return (
    <Center minH="100vh" bg="gray.50">
      <Box
        bg="white"
        p={8}
        rounded="md"
        shadow="md"
        w="full"
        maxW="md"
        textAlign="center"
      >
        <Center mb={4}>
          <Icon as={FaRegClipboard} w={10} h={10} color="orange.500" />
        </Center>
        <Heading size="md" mb={1}>
          Abrir caja
        </Heading>
        <Text fontSize="sm" color="gray.500" mb={6}>
          Abrir y administrar caja 
        </Text>

        <VStack spacing={4} align="stretch">
          <FormControl>
            <FormLabel>Cajero</FormLabel>
            <Input value={operatorName} isReadOnly />
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Monto Inicial</FormLabel>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <FaDollarSign />
              </InputLeftElement>
              <Input
                type="number"
                placeholder="0.00"
                value={initialAmount}
                onChange={(e) => setInitialAmount(e.target.value)}
              />
            </InputGroup>
          </FormControl>

          <Button
            colorScheme="purple"
            onClick={handleOpenRegister}
            isLoading={loading}
            isDisabled={!initialAmount}
          >
            Abrir Caja
          </Button>
        </VStack>
      </Box>
    </Center>
  );
};

export default OpenCashRegister;
