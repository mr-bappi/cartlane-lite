export function useCartLaneExtensionData(extensions) {
  const reactiveData = extensions?.cartlane;
  if (reactiveData && typeof reactiveData === 'object') {
    return reactiveData;
  }

  return window.cartlaneCheckoutBlocks || {};
}
