
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Play } from '@lucide/vue'

const props = defineProps<{
  enlace: string
  poster?: string
  titulo: string
}>()

const cargado = ref(false)

const idVideo = computed(() => {
  try {
    const url = new URL(props.enlace)
    if (url.hostname === 'youtu.be') return url.pathname.slice(1)
    return url.searchParams.get('v') ?? ''
  } catch {
    return ''
  }
})
</script>


<template>
    <div v-if="idVideo" class="group relative aspect-video w-full overflow-hidden bg-black">
        <iframe
        v-if="cargado"
        :src="`https://www.youtube-nocookie.com/embed/${idVideo}?autoplay=1&rel=0`"
        :title="titulo"
        class="size-full"
        allow="autoplay; fullscreen; picture-in-picture"
        allowfullscreen
        />

         <button
                v-else
                type="button"
                class="absolute inset-0 grid place-items-center"
                :aria-label="`Reproducir ${titulo}`"
                @click="cargado = true"
                >
                <img v-if="poster" :src="poster" alt="" class="absolute inset-0 size-full object-cover" />
                <span class="absolute inset-0 bg-black/25" />
                <span
                    class="relative grid size-20 place-items-center rounded-full bg-white/90 text-neutral-900 transition-transform duration-300 group-hover:scale-110"
                >
                    <Play class="size-9 translate-x-0.5" fill="currentColor" />
                </span>
        </button>
    </div>
</template>