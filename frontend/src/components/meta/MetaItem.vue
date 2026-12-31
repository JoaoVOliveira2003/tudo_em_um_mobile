<template>
  <q-expansion-item :group="`metas-${meta.id_meta_pai ?? 'raiz'}`">
    <template #header>
      <q-item-section>
        <q-item-label class="pv-cartao-tipo__nome">{{ meta.titulo }}</q-item-label>
        <q-item-label caption>
          {{ meta.categoria }} • {{ meta.periodicidade }}
          <span v-if="meta.filhas.length">• {{ meta.filhas.length }} submeta(s)</span>
        </q-item-label>
      </q-item-section>
      <q-item-section side>
        <q-icon :name="meta.concluida ? 'check_circle' : 'pending'" :color="meta.concluida ? 'green-8' : 'orange-8'"
          size="sm" />
      </q-item-section>
    </template>

    <q-separator />

    <q-card-section>
      <p v-if="meta.descricao" class="pv-item-registro__descricao q-mb-md">{{ meta.descricao }}</p>

      <div class="row justify-between q-mb-xs text-caption">
        <span>Progresso</span>
        <strong>{{ progresso }}%</strong>
      </div>
      <q-linear-progress :value="progresso / 100" color="green-8" track-color="grey-3" rounded size="8px" />
      <div class="row justify-between q-mt-sm text-caption text-grey-7">
        <span>{{ meta.meta_progresso }} / {{ meta.valor_objetivo }}</span>
        <span v-if="meta.data_fim">Até {{ formatarData(meta.data_fim) }}</span>
      </div>

      <div class="row justify-end q-gutter-x-sm q-mt-sm">
        <q-btn flat no-caps icon="edit" label="Editar" class="pv-btn-texto" @click="emit('editar', meta.id)" />
        <q-btn flat no-caps icon="delete_outline" label="Excluir" color="negative" @click="emit('excluir', meta.id)" />
      </div>
    </q-card-section>

    <!-- o componente chama a si mesmo: um nível para cada geração -->
    <div v-if="meta.filhas.length" class="filhas">
      <!-- repassa os eventos para cima, nível por nível -->
      <MetaItem v-for="filha in meta.filhas" :key="filha.id" :meta="filha" @editar="emit('editar', $event)"
        @excluir="emit('excluir', $event)" />
    </div>
  </q-expansion-item>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface MetaArvore {
  id: number
  id_meta_pai?: number | null
  titulo: string
  descricao?: string
  categoria: string
  periodicidade: string
  valor_objetivo: number
  meta_progresso: number
  data_fim?: string
  concluida: boolean
  filhas: MetaArvore[]
}

const props = defineProps<{ meta: MetaArvore }>()

const emit = defineEmits<{
  editar: [id: number]
  excluir: [id: number]
}>()

const progresso = computed(() => {
  if (!props.meta.valor_objetivo) return 0

  return Math.min(100, Math.round((Number(props.meta.meta_progresso) / Number(props.meta.valor_objetivo)) * 100))
})

function formatarData(data: string) {
  return new Date(`${data}T00:00:00`).toLocaleDateString('pt-BR')
}
</script>

<style scoped>
.filhas {
  margin-left: 12px;
  border-left: 2px solid var(--pv-line-strong);
}
</style>
