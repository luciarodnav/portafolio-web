
import { computed, ref, type ShallowRef } from 'vue'

export function formatoTiempo(segundos: number) {
  if (!Number.isFinite(segundos)) return '0:00'
  const minutos = Math.floor(segundos / 60)
  const resto = Math.floor(segundos % 60)
  return `${minutos}:${String(resto).padStart(2, '0')}`
}

export function useReproductor(
  video: Readonly<ShallowRef<HTMLVideoElement | null>>,
  contenedor: Readonly<ShallowRef<HTMLElement | null>>,
) {

        const reproduciendo = ref(false)
        const iniciado = ref(false)
        const silenciado = ref(false)
        const tiempo = ref(0)
        const duracion = ref(0)

        const progreso = computed(() => (duracion.value ? (tiempo.value / duracion.value) * 100 : 0))

        function alternar() {
            const el = video.value
            if (!el) return
            if (el.paused) {
            void el.play()
            iniciado.value = true
            } else {
            el.pause()
            }
        }

        function buscar(porcentaje: number) {
            const el = video.value
            if (!el || !duracion.value) return
            el.currentTime = (porcentaje / 100) * duracion.value
        }

        function silenciar() {
            const el = video.value
            if (!el) return
            el.muted = !el.muted
            silenciado.value = el.muted
        }

        function pantallaCompleta() {
            if (document.fullscreenElement) void document.exitFullscreen()
            else void contenedor.value?.requestFullscreen()
        }

        function alCargarMetadatos() {
            duracion.value = video.value?.duration ?? 0
        }
        function alActualizarTiempo() {
            tiempo.value = video.value?.currentTime ?? 0
        }
        function alReproducir() {
            reproduciendo.value = true
        }
        function alPausar() {
            reproduciendo.value = false
        }

        return {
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
        }
        }
