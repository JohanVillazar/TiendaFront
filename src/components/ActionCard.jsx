// ActionCard.jsx
import { Box, Text, Stack, Icon } from "@chakra-ui/react";

export default function ActionCard({ label, desc, icon, onClick }) {
  return (
    <Box
      p={5}
      borderWidth="1px"
      borderRadius="lg"
      _hover={{ shadow: "md", cursor: "pointer", bg: "gray.50" }}
      onClick={onClick}
    >
      <Stack align="center" spacing={3}>
        <Icon as={() => icon} boxSize={8} />
        <Text fontWeight="bold">{label}</Text>
        {desc && <Text fontSize="sm" color="gray.500">{desc}</Text>}
      </Stack>
    </Box>
  );
}

