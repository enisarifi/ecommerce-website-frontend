<template>
  <img
      :src="imageSrc"
      @error="handleError"
      v-bind="$attrs"
  />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import client from "@/heplers/client.js";


const props = defineProps({
  src: String
});

const imageSrc = ref('');
let objectUrl = null;

onMounted(async () => {
  if (!props.src) return;

  try {
    // Handle external URLs
    if (props.src.startsWith('http')) {
      imageSrc.value = props.src;
      return;
    }

    // Handle authenticated images
    const token = localStorage.getItem('authToken');
    const response = await client.get(`/images?path=${encodeURIComponent(props.src)}`)

    objectUrl = URL.createObjectURL(response.data);
    imageSrc.value = objectUrl;
  } catch (e) {
    console.log("Error : " + e);
    console.error('Image load failed:', e);
    handleError();
  }
});

const handleError = () => {
  imageSrc.value = '/placeholder-image.jpg';
};

onUnmounted(() => {
  if (objectUrl) URL.revokeObjectURL(objectUrl);
});
</script>