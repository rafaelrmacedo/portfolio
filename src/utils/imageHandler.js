import { ref } from 'vue';

export function useImageFallback() {
  const imageError = ref(false);

  const handleImageError = () => {
    imageError.value = true;
  };

  return {
    imageError,
    handleImageError
  };
}
