import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  MenuDivider,
  Text,
  HStack,
} from '@chakra-ui/react'
import { BsThreeDotsVertical } from 'react-icons/bs'
import { FiEdit3 } from 'react-icons/fi'
import { FaCube, FaDollarSign } from 'react-icons/fa'
import { DeleteIcon } from '@chakra-ui/icons'

const ProductActionsMenu = ({ onEdit, onModifyStock, onUpdatePrices, onDelete }) => {
  return (
    <Menu>
      <MenuButton
        as={IconButton}
        aria-label="Options"
        icon={<BsThreeDotsVertical />}
        variant="ghost"
        size="sm"
      />
      <MenuList fontSize="sm">
        <Text px={4} pt={2} fontWeight="semibold" color="gray.500">
          Acciones
        </Text>
        <MenuItem icon={<FaCube />} onClick={onModifyStock}>
          Modificar stock
        </MenuItem>
        <MenuItem icon={<FaDollarSign />} onClick={onUpdatePrices}>
          Actualizar precios
        </MenuItem>
        <MenuDivider />
        <MenuItem icon={<DeleteIcon />} color="red.500" onClick={onDelete}>
          Eliminar
        </MenuItem>
      </MenuList>
    </Menu>
  )
}

export default ProductActionsMenu
