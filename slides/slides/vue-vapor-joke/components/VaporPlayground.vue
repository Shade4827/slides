<script setup lang="ts">
import { computed, ref } from 'vue'
import { VaporOverlay } from '../vendor/vue-vapor-overlay.js'

type VaporDirection = 'up' | 'down' | 'left' | 'right'

const props = withDefaults(
  defineProps<{
    /** パネル幅。CSS の `--vp-width` / `width` でも上書き可 */
    width?: string
    /** 上端からの位置。小さいほど上。CSS の `--vp-top` / `top` でも上書き可 */
    top?: string
    /** 横位置（中央基準）。CSS の `--vp-left` / `left` でも上書き可 */
    left?: string
  }>(),
  {
    width: '600px',
    top: '7.5rem',
    left: '50%',
  },
)

/** props を実 CSS として当てる（スライドの scoped CSS が子に届かない対策） */
const panelStyle = computed(() => ({
  '--vp-width': props.width,
  '--vp-top': props.top,
  '--vp-left': props.left,
  width: `min(${props.width}, calc(100vw - 2rem))`,
  top: props.top,
  left: props.left,
}))

const direction = ref<VaporDirection>('up')
const density = ref(1.4)
const opacity = ref(0.9)
const speed = ref(1.1)
const drift = ref(64)
const blur = ref(2)
const color = ref('#e7eef6')
const paused = ref(false)
const ignoreReducedMotion = ref(false)
</script>

<template>
  <form
    class="panel vapor-playground-panel"
    :style="panelStyle"
    @submit.prevent
    @click.stop
    @pointerdown.stop
  >
    <p class="panel-title">props</p>

    <div class="fields">
      <label>
        <span>direction</span>
        <select v-model="direction">
          <option value="up">up</option>
          <option value="down">down</option>
          <option value="left">left</option>
          <option value="right">right</option>
        </select>
      </label>

      <label>
        <span>color</span>
        <input v-model="color" type="color" />
      </label>

      <label>
        <span>density <b>{{ density.toFixed(2) }}</b></span>
        <input v-model.number="density" type="range" min="0" max="4" step="0.05" />
      </label>

      <label>
        <span>opacity <b>{{ opacity.toFixed(2) }}</b></span>
        <input v-model.number="opacity" type="range" min="0" max="1" step="0.02" />
      </label>

      <label>
        <span>speed <b>{{ speed.toFixed(2) }}</b></span>
        <input v-model.number="speed" type="range" min="0" max="3" step="0.05" />
      </label>

      <label>
        <span>drift <b>{{ drift }}</b></span>
        <input v-model.number="drift" type="range" min="0" max="180" step="1" />
      </label>

      <label>
        <span>blur <b>{{ blur }}</b></span>
        <input v-model.number="blur" type="range" min="0" max="24" step="1" />
      </label>

      <div class="toggles">
        <button type="button" :aria-pressed="paused" @click="paused = !paused">
          paused: {{ paused }}
        </button>
        <button
          type="button"
          :aria-pressed="ignoreReducedMotion"
          @click="ignoreReducedMotion = !ignoreReducedMotion"
        >
          ignoreReducedMotion: {{ ignoreReducedMotion }}
        </button>
      </div>
    </div>
  </form>

  <VaporOverlay
    mode="viewport"
    :direction="direction"
    :density="density"
    :opacity="opacity"
    :speed="speed"
    :drift="drift"
    :blur="blur"
    :color="color"
    :paused="paused"
    :ignore-reduced-motion="ignoreReducedMotion"
  />
</template>

<style scoped>
.panel {
  position: absolute;
  left: var(--vp-left, 50%);
  top: var(--vp-top, 7.5rem);
  transform: translateX(-50%);
  z-index: 0;
  width: min(var(--vp-width, 600px), calc(100% - 2rem));
  max-height: var(--vp-max-height, calc(100% - 9rem));
  overflow: auto;
  display: grid;
  gap: 0.75rem;
  padding: 1rem 1.1rem 1.15rem;
  border: 1px solid rgba(0, 0, 0, 0.25);
  border-radius: 0;
  background: #3a3a3a;
  color: #f3f4f6;
  text-align: left;
  font-size: 0.8rem;
  line-height: 1.35;
  pointer-events: auto;
}

.panel-title {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #e5e7eb;
}

.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem 1rem;
}

label {
  display: grid;
  gap: 0.3rem;
  min-width: 0;
}

label span {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  color: #f3f4f6;
}

label b {
  color: #fff;
  font-variant-numeric: tabular-nums;
}

input[type='range'],
input[type='color'],
select,
button {
  width: 100%;
  font: inherit;
  color: inherit;
}

input[type='range'] {
  accent-color: #d1d5db;
}

input[type='color'] {
  height: 2rem;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 0;
  background: transparent;
}

select,
button {
  border: 1px solid rgba(0, 0, 0, 0.3);
  border-radius: 0;
  background: #2f2f2f;
  padding: 0.35rem 0.5rem;
}

.toggles {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.35rem;
  align-self: end;
}

button {
  cursor: pointer;
}

button[aria-pressed='true'] {
  border-color: #111;
  background: #1f1f1f;
}
</style>
