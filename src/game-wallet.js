import nacl from 'tweetnacl';
import bs58 from 'bs58';

export async function signGameMessage(target, wallet, message) {
  if (!target?.provider)
    throw Error('Wallet not connected');

  const provider = target.provider;
  let signature;

  if (target.standard) {
    const account = provider.accounts?.find(
      a => a.address === wallet
    );

    if (!account)
      throw Error('Wallet account not found');

    const [output] = await provider.features[
      'solana:signMessage'
    ].signMessage({account, message});

    if (output?.signedMessage &&
        !nacl.verify(output.signedMessage, message))
      throw Error('Signed message mismatch');

    signature = output?.signature;
  } else {
    if (String(provider.publicKey) !== wallet)
      throw Error('Wallet account changed');

    const output = await provider.signMessage(
      message, 'utf8'
    );

    signature = output?.signature || output;
  }

  if (!signature ||
      !nacl.sign.detached.verify(
        message,
        new Uint8Array(signature),
        bs58.decode(wallet)
      ))
    throw Error('Game signature verification failed');

  return bs58.encode(new Uint8Array(signature));
}
