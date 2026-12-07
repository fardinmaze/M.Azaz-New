import { ref } from 'vue'

// A video that rests on its first frame. Hovering plays it; once the cursor has left, the current
// play runs to the end and the video returns to the first frame, paused.
export function useHoverPlay() {
  const video = ref(null)
  let hovering = false
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const enter = () => {
    hovering = true
    if (!reduce) video.value?.play().catch(() => {})
  }
  const leave = () => { hovering = false }
  const ended = () => {
    const v = video.value
    if (!v) return
    v.currentTime = 0
    if (hovering && !reduce) v.play().catch(() => {})
  }
  return { video, enter, leave, ended }
}
