import { useAccount, useBalance } from 'wagmi';
import { Text, Spinner, Box } from '@chakra-ui/react';
import { useEffect, useState } from 'react';

const WalletBalance = () => {
  const { address, isConnected } = useAccount();
  const { data, isLoading } = useBalance({ address });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient || !isConnected || !address) return null;

  return (
    <Box>
      {isLoading ? (
        <Spinner size="sm" color="gray.400" />
      ) : (
        <Text fontSize="md" color="green.300">
          💰 Balance: {parseFloat(data?.formatted || '0').toFixed(4)} {data?.symbol}
        </Text>
      )}
    </Box>
  );
};

export default WalletBalance;
