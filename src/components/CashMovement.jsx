import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Select,
  Stat,
  StatLabel,
  StatNumber,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  Textarea,
  useColorModeValue,
  useToast,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";

const CashMovement = ({ initialAmount, operatorName }) => {
  const [transactionType, setTransactionType] = useState("ingreso");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [closing, setClosing] = useState(false);
  const [cashData, setCashData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cashSummary, setCashSummary] = useState(null);
  const [sessionInfo, setSessionInfo] = useState(null);
  const toast = useToast();
  const navigate = useNavigate();

  const cardBg = useColorModeValue("white", "gray.800");
  const cardShadow = "lg";

  const fetchCashRegister = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:4000/api/cashregister/getcash", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("No hay caja abierta");

      const data = await res.json();
      setCashData(data);
    } catch (error) {
      console.error("Error al obtener la caja abierta:", error);
    }
  };

  const fetchCashSummary = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:4000/api/cashregister/summary", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("No se pudo obtener resumen de caja");

      const data = await res.json();
      setCashSummary(data);
    } catch (error) {
      console.error("Error al obtener resumen de caja:", error);
    }
  };
    const fetchSessionInfo = async () => {
       const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:4000/api/cashregister/get-info", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("No se pudo obtener la información de la sesión");

      const data = await res.json();
      setSessionInfo(data);
    } catch (error) {
      console.error("Error al obtener la información de sesión:", error);
    }
  };

  useEffect(() => {
    fetchCashRegister();
    fetchCashSummary();
    fetchSessionInfo();
  }, []);

  const handleCloseCash = async () => {
    const token = localStorage.getItem("token");

    try {
      setClosing(true);
      const res = await fetch("http://localhost:4000/api/cashregister/close", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Error al cerrar la caja.");
      }

      toast({
        title: "Caja cerrada",
        description: data.message,
        status: "success",
        duration: 4000,
        isClosable: true,
      });

      localStorage.removeItem("cashRegisterOpened");
      localStorage.removeItem("cashInitialAmount");
      localStorage.removeItem("cashOperator");

      navigate("/open-cash-register");
    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setClosing(false);
    }
  };

  const handleRegisterMovement = async () => {
    if (!amount || !description) {
      toast({
        title: "Campos incompletos",
        description: "Por favor completa todos los campos.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsSubmitting(true);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:4000/api/movements/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          type: transactionType,
          amount,
          description,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Error al registrar el movimiento");
      }

      toast({
        title: "Movimiento registrado",
        description: data.message,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      setAmount("");
      setDescription("");
      setTransactionType("ingreso");

      fetchCashRegister();
      fetchCashSummary(); // recargar resumen
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box p={6}>
      <Flex justify="space-between" align="center" mb={6}>
        <Heading size="lg">Gestión de Caja</Heading>
        <Flex direction="column" align="flex-end">
          <Text fontWeight="bold" fontSize="xl" color="green.500">
            Monto Actual:{" "}
            {cashData
              ? `$${parseFloat(cashData.currentAmount).toLocaleString("es-CO")}`
              : "Cargando..."}
          </Text>

          <Button colorScheme="red" mt={2} onClick={handleCloseCash} isLoading={closing}>
            Cerrar Caja
          </Button>
        </Flex>
      </Flex>

      {/* Tarjetas de resumen */}
      <Flex gap={4} flexWrap="wrap" mb={6} bg={cardBg} shadow={cardShadow} p={6}>
        <StatCard
          label="Monto de Apertura"
          value={
            cashData
              ? `$${parseFloat(cashData.initialAmount).toLocaleString("es-CO")}`
              : "Cargando..."
          }
          iconColor="blue.500"
        />

        <StatCard
          label="Total ventas/Ingresos"
          value={
            cashSummary
              ? `$${(cashSummary.totalIngresos + cashSummary.totalVentas).toLocaleString("es-CO")}`
              : "Cargando..."
          }
          iconColor="green.500"
        />

        <StatCard
          label="Total gastos/Compras"
          value={
            cashSummary
              ? `$${cashSummary.totalGastos.toLocaleString("es-CO")}`
              : "Cargando..."
          }
          iconColor="red.500"
        />


        <StatCard
          label="Transacciones"
          value={
            cashSummary
              ? `${cashSummary.totalTransacciones}`
              : "Cargando..."
          }
          iconColor="purple.500"
        />
      </Flex>

      <Tabs variant="enclosed">
        <TabList>
          <Tab>Agregar un Movimiento</Tab>
          <Tab>Sesión Actual</Tab>
          <Tab>Historial</Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            <Box bg={cardBg} shadow={cardShadow} p={6} borderRadius="lg">
              <Heading size="md" mb={4}>
                Registrar Movimiento
              </Heading>
              <Text fontSize="sm" mb={4}>
                Gastos, ingresos extras, etc.
              </Text>

              <Flex gap={4} mb={4} wrap="wrap">
                <Box flex={1}>
                  <Text mb={1}>Tipo de transacción</Text>
                  <Select
                    value={transactionType}
                    onChange={(e) => setTransactionType(e.target.value)}
                  >
                    <option value="ingreso">Ingreso</option>
                    <option value="gasto">Gasto</option>
                  </Select>
                </Box>

                <Box flex={1}>
                  <Text mb={1}>Monto $</Text>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) =>
                      setAmount(parseFloat(e.target.value) || "")
                    }
                  />
                </Box>
              </Flex>

              <Box mb={6}>
                <Text mb={1}>Descripción del movimiento</Text>
                <Textarea
                  placeholder="Ej: pago de factura"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Box>

              <Button
                width="50%"
                colorScheme="purple"
                mt={4}
                onClick={handleRegisterMovement}
                isLoading={isSubmitting}
              >
                Registrar Movimiento
              </Button>
            </Box>
          </TabPanel>

          <TabPanel>
  {sessionInfo ? (
    <Box p={6} borderRadius="xl" boxShadow="md" bg="white" maxW="lg">
      <Text fontSize="2xl" fontWeight="bold" mb={4}>
        Detalles de la Sesión Actual
      </Text>
      <Flex direction="column" gap={3}>
        <Text><strong>Cajero:</strong> {sessionInfo.operatorName}</Text>
        <Text>
          <strong>Hora de Apertura:</strong>{" "}
          {format(new Date(sessionInfo.openTime), "dd/MM/yyyy HH:mm")}
        </Text>
        <Flex gap={4} mt={2}>
          <Stat>
            <StatLabel>Ventas</StatLabel>
            <StatNumber color="blue.500">{sessionInfo.salesCount}</StatNumber>
          </Stat>
          <Stat>
            <StatLabel>Ingresos</StatLabel>
            <StatNumber color="green.500">{sessionInfo.ingresosCount}</StatNumber>
          </Stat>
          <Stat>
            <StatLabel>Gastos</StatLabel>
            <StatNumber color="red.500">{sessionInfo.gastosCount}</StatNumber>
          </Stat>
        </Flex>
      </Flex>
    </Box>
  ) : (
    <Text>Cargando información de sesión...</Text>
  )}

</TabPanel>


          <TabPanel>
            <Text>Historial de sesiones aparecerá aquí...</Text>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </Box>
  );
};

const StatCard = ({ label, value, iconColor }) => (
  <Box flex="1" minW="200px" p={5} bg="gray.50" boxShadow="md" borderRadius="lg">
    <Stat>
      <StatLabel>{label}</StatLabel>
      <StatNumber color={iconColor}>{value}</StatNumber>
    </Stat>
  </Box>
);

export default CashMovement;

