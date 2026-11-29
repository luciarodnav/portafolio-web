
<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { categorias, obras } from '@/datos/portafolio'
import VisorImagenes from '@/components/VisorImagenes.vue'
import { useLightbox } from '@/composables/useLightbox'
import ReproductorVideo from '@/components/ReproductorVideo.vue'
import VideoYoutube from '@/components/VideoYoutube.vue'

const props = defineProps<{ categoria: string; id: string }>()
const obra = computed(() => obras.find((o) => o.id === props.id))
const nombreCategoria = computed(
    () => categorias.find((c) => c.id === obra.value?.categoria)?.nombre,
)

const imagenes = computed(() => obra.value?.imagenes ?? [])
const { abierto, indice, actual, abrir, siguiente, anterior } = useLightbox(imagenes)


</script>

<template>
  <article v-if="obra">

    <Button as-child variant="ghost" size="sm" class="-ml-3 mb-4 text-base italic">
      <RouterLink :to="`/obras/${categoria}`">
        <ArrowLeft />
        volver
      </RouterLink>
    </Button>

    <h1 class="text-5xl">{{ obra.titulo }}</h1>

    <div class="mt-4 flex flex-wrap items-center gap-2">
      <Badge>{{ nombreCategoria }}</Badge>
      <Badge variant="secondary">{{ obra.anio }}</Badge>
      <Badge v-if="obra.duracion" variant="outline">{{ obra.duracion }}</Badge>
    </div>

    <p class="mt-3 text-muted-foreground">{{ obra.tecnica }}</p>
    <p class="mt-4 max-w-2xl">{{ obra.descripcion }}</p>



    <ReproductorVideo
      v-if="obra.video"
      :src="obra.video"
      :poster="obra.imagenes[0]"
      :titulo="obra.titulo"
      class="mt-8"
    />

     <VideoYoutube
        v-else-if="obra.enlace"
        :enlace="obra.enlace"
        :poster="obra.imagenes[0]"
        :titulo="obra.titulo"
        class="mt-8"
      />



    <div class="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
      <button
        v-for="(imagen, i) in obra.imagenes"
        :key="imagen"
        type="button"
        class="group overflow-hidden bg-muted"
        :aria-label="`Ampliar imagen ${i + 1} de ${obra.imagenes.length}`"
        @click="abrir(i)"
      >
        <img
          :src="imagen"
          :alt="`${obra.titulo} (${i + 1} de ${obra.imagenes.length})`"
          class="aspect-video w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </button>
    </div>

    <VisorImagenes
      v-model:abierto="abierto"
      :imagen="actual"
      :titulo="obra.titulo"
      :posicion="indice + 1"
      :total="obra.imagenes.length"
      @siguiente="siguiente"
      @anterior="anterior"
    />
  </article>
  
  <p v-else>Esta obra no existe.</p>
</template>