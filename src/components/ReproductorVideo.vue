

<script setup lang="ts">

import { Maximize, Pause, Play, Volume2, VolumeX } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { formatoTiempo, useReproductor } from '@/composables/useReproductor'
import { useTemplateRef } from 'vue'


defineProps<{
  src: string
  poster?: string
  titulo: string
}>()

const elVideo = useTemplateRef<HTMLVideoElement>('video')
const elContenedor = useTemplateRef<HTMLElement>('contenedor')



const {
  reproduciendo,
  iniciado,
  silenciado,
  tiempo,
  duracion,
  progreso,
  alternar,
  buscar,
  silenciar,
  pantallaCompleta,
  alCargarMetadatos,
  alActualizarTiempo,
  alReproducir,
  alPausar,
} = useReproductor(elVideo, elContenedor)

</script>


<template>

    <div ref="contenedor" class="contenedor group relative aspect-video w-full overflow-hidden bg-[#3b2039]">
    <video
      ref="video"
      :src="src"
      :poster="poster"
      :aria-label="titulo"
      preload="metadata"
      playsinline
      :class="iniciado ? 'opacity-100' : 'opacity-0'"
      @click="alternar"
      @loadedmetadata="alCargarMetadatos"
      @timeupdate="alActualizarTiempo"
      @play="alReproducir"
      @pause="alPausar"
    />

    <button
      v-if="!reproduciendo"
      type="button"
      class="absolute inset-0 grid place-items-center"
      :class="iniciado ? 'bg-black/25' : ''"
      aria-label="Reproducir"
      @click="alternar"
    >
      <span
        class="grid size-20 place-items-center rounded-full bg-white/90 text-neutral-900 transition-transform duration-300 group-hover:scale-110"
      >
        <Play class="size-9 translate-x-0.5" fill="currentColor" />
      </span>
    </button>

    <div
        v-if="iniciado"
        class="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-10 text-white sm:gap-3 sm:px-4"
        >
        <Button
            variant="ghost"
            size="icon"
            class="text-white hover:bg-white/15 hover:text-white"
            :aria-label="reproduciendo ? 'Pausar' : 'Reproducir'"
            @click="alternar"
        >
            <Pause v-if="reproduciendo" />
            <Play v-else />
        </Button>

        <span class="text-sm tabular-nums">{{ formatoTiempo(tiempo) }} / {{ formatoTiempo(duracion) }}</span>

        <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            :value="progreso"
            class="h-1 flex-1 cursor-pointer accent-white"
            aria-label="Progreso del vídeo"
            @input="buscar(Number(($event.target as HTMLInputElement).value))"
        />

        <Button
            variant="ghost"
            size="icon"
            class="text-white hover:bg-white/15 hover:text-white"
            :aria-label="silenciado ? 'Activar sonido' : 'Silenciar'"
            @click="silenciar"
        >
            <VolumeX v-if="silenciado" />
            <Volume2 v-else />
        </Button>

        <Button
            variant="ghost"
            size="icon"
            class="text-white hover:bg-white/15 hover:text-white"
            aria-label="Pantalla completa"
            @click="pantallaCompleta"
        >
            <Maximize />
        </Button>
        </div>
    </div>


</template>



<style scoped>

    .contenedor:fullscreen {
        aspect-ratio: auto;
        }

</style>