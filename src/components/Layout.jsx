import { Box, Flex } from '@chakra-ui/react'
import Sidebar from './Sidebar'

const Layout = ({ children }) => {
  return (
    <Flex>
      <Sidebar />
      <Box ml="260px" p={6} w="full">
        {children}
      </Box>
    </Flex>
  )
}

export default Layout