<template>
  <q-dialog
    v-model="aberto"
    :persistent="carregando"
    transition-show="scale"
    transition-hide="scale"
  >
    <q-card
      class="pv-dialogo pv-dialogo--confirmacao"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pv-titulo-confirmacao"
    >
      <div class="pv-dialogo__cabecalho">
        <span class="pv-dialogo__icone" aria-hidden="true">
          <q-icon name="delete_outline" size="24px" />
        </span>

        <div class="pv-dialogo__titulo-grupo">
          <h2 id="pv-titulo-confirmacao" class="pv-dialogo__titulo">
            {{ titulo }}
          </h2>
        </div>

        <q-btn
          flat
          round
          dense
          icon="close"
          class="pv-dialogo__fechar"
          aria-label="Fechar confirmação"
          :disable="carregando"
          @click="fechar"
        />
      </div>

      <div class="pv-dialogo__corpo pv-confirmacao__corpo">
        <p class="pv-confirmacao__texto">{{ mensagem }}</p>
      </div>

      <div class="pv-dialogo__rodape">
        <q-btn
          flat
          no-caps
          label="Cancelar"
          class="pv-btn-secundario"
          :disable="carregando"
          @click="fechar"
        />

        <q-btn
          unelevated
          no-caps
          icon="delete_outline"
          class="pv-btn-acao"
          :loading="carregando"
          :label="rotuloConfirmar"
          :disable="carregando"
          @click="emit('confirmar')"
        />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    titulo: string
    mensagem: string
    rotuloConfirmar?: string
    carregando?: boolean
  }>(),
  {
    rotuloConfirmar: 'Excluir',
    carregando: false
  }
)

const emit = defineEmits<{
  'update:modelValue': [valor: boolean]
  confirmar: []
}>()

const aberto = computed({
  get: () => props.modelValue,
  set: valor => emit('update:modelValue', valor)
})

function fechar() {
  if (props.carregando) return
  emit('update:modelValue', false)
}
</script>
