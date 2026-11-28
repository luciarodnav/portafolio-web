
import { onMounted, onUnmounted, ref, computed, type Ref } from 'vue'


export function useLightbox(imagenes: Ref<string[]>) {
    const abierto = ref(false)
    const indice = ref(0)
    const actual = computed(() => imagenes.value[indice.value])

    function abrir(i: number) {
        indice.value = i
        abierto.value = true
    }

    function siguiente() {
        const total = imagenes.value.length
        if (total) indice.value = (indice.value + 1) % total
    }

    function anterior() {
        const total = imagenes.value.length
        if (total) indice.value = (indice.value - 1 + total) % total
    }

    function alPulsarTecla(evento: KeyboardEvent) {
    if (!abierto.value) return
    if (evento.key === 'ArrowRight') siguiente()
    if (evento.key === 'ArrowLeft') anterior()
    }

    onMounted(() => window.addEventListener('keydown', alPulsarTecla))

    onUnmounted(() => window.removeEventListener('keydown', alPulsarTecla))

    return { abierto, indice, actual, abrir, siguiente, anterior }
    }