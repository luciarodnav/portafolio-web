

<script setup lang="ts">
    import { ref, watch } from 'vue'
    import { ChevronLeft, ChevronRight } from '@lucide/vue'
    import { Button } from '@/components/ui/button'
    import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'


    const abierto = defineModel<boolean>('abierto', { required: true })

    const props = defineProps<{
    imagen: string | undefined
    titulo: string
    posicion: number
    total: number
    }>()

    const emit = defineEmits<{ siguiente: []; anterior: [] }>()

    const direccion = ref<'siguiente' | 'anterior'>('siguiente')
    watch(
      () => props.posicion,
      (nueva, vieja) => {
        const salto = nueva - vieja
        // Si salta de la última a la primera (o al revés), la dirección es la contraria
        const avanza = Math.abs(salto) > 1 ? salto < 0 : salto > 0
        direccion.value = avanza ? 'siguiente' : 'anterior'
      },
    )

    let inicioX = 0
    function alEmpezarToque(evento: TouchEvent) {
    inicioX = evento.changedTouches[0]?.clientX ?? 0
    }
    function alTerminarToque(evento: TouchEvent) {
    const diferencia = (evento.changedTouches[0]?.clientX ?? 0) - inicioX
    if (Math.abs(diferencia) < 50) return
    if (diferencia < 0) emit('siguiente')
    else emit('anterior')
    }

</script>

<template>
    <Dialog v-model:open="abierto">
        <DialogContent
              class="flex max-h-[85svh] w-[88vw] max-w-5xl flex-col items-center gap-3 border border-border bg-background p-4 text-foreground sm:max-w-5xl"
        @touchstart="alEmpezarToque"
        @touchend="alTerminarToque"
        >
        <DialogTitle class="sr-only">{{ titulo }}</DialogTitle>
        <DialogDescription class="sr-only">Imagen {{ posicion }} de {{ total }}</DialogDescription>

      <div class="relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden">            
       <Transition :name="direccion" mode="out-in">
          <img
            v-if="imagen"
            :key="imagen"
            :src="imagen"
            :alt="`${titulo} (${posicion} de ${total})`"
            class="max-h-[68svh] max-w-full object-contain"
          />
        </Transition>

        <Button
          v-if="total > 1"
          variant="ghost"
          size="icon"
          class="absolute left-2 z-10 size-11 rounded-full bg-background/70 backdrop-blur-sm hover:bg-background"          aria-label="Imagen anterior"
          @click="emit('anterior')"
        >
          <ChevronLeft class="size-8" />
        </Button>

        <Button
          v-if="total > 1"
          variant="ghost"
          size="icon"
          class="absolute right-2 z-10 size-11 rounded-full bg-background/70 backdrop-blur-sm hover:bg-background"          aria-label="Imagen siguiente"
          @click="emit('siguiente')"
        >
          <ChevronRight class="size-8" />
        </Button>
      </div>

      <p class="text-sm tabular-nums text-muted-foreground">{{ posicion }} / {{ total }}</p>    </DialogContent>

  </Dialog>


</template>


<style scoped>

.siguiente-enter-active,
.siguiente-leave-active,
.anterior-enter-active,
.anterior-leave-active {
  transition:
    opacity 250ms ease,
    transform 250ms ease;
}

.siguiente-enter-from,
.anterior-leave-to {
  opacity: 0;
  transform: translateX(32px);
}

.siguiente-leave-to,
.anterior-enter-from {
  opacity: 0;
  transform: translateX(-32px);
}




</style>