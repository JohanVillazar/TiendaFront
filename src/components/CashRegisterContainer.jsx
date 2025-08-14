import { useState, useEffect } from "react";
import OpenCashRegister from "./OpenCashRegister";
import CashMovement from "./CashMovement";

const CashRegisterContainer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [initialAmount, setInitialAmount] = useState(0);
  const [operatorName, setOperatorName] = useState("");

  useEffect(() => {
    const cashOpen = localStorage.getItem("cashRegisterOpened") === "true";
    const storedAmount = localStorage.getItem("cashInitialAmount");
    const storedOperator = localStorage.getItem("cashOperator");

    if (cashOpen) {
      setIsOpen(true);
      if (storedAmount) setInitialAmount(parseFloat(storedAmount));
      if (storedOperator) setOperatorName(storedOperator);
    }
  }, []);

  const handleOpenSuccess = ({ amount, operator }) => {
    setInitialAmount(amount);
    setOperatorName(operator);
    setIsOpen(true);
  };

  return isOpen ? (
    <CashMovement initialAmount={initialAmount} operatorName={operatorName} />
  ) : (
    <OpenCashRegister onOpenSuccess={handleOpenSuccess} />
  );
};

export default CashRegisterContainer;
