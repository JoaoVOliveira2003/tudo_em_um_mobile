<template>
  <div class="q-pa-md">
    <div v-if="carregando" class="row justify-center q-pa-xl">
      <q-spinner color="green" size="48px" />
    </div>

    <div v-else-if="!dados.length" class="text-center text-grey q-pa-xl">
      Nenhum exercício encontrado.
    </div>

    <template v-else>
      <div class="text-h6">{{ dados[0]?.nome_treino_dia }}</div>
      <div class="text-caption text-grey q-mb-md">
        {{dados.filter((e) => e.realizado).length}} de {{ dados.length }} concluídos
      </div>

      <q-list bordered separator class="rounded-borders q-mb-md">
        <template v-for="(ex, i) in dados" :key="ex.id_execucao_exercicio">
          <q-item-label v-if="ex.nome_tipo_treino !== dados[i - 1]?.nome_tipo_treino" header
            class="text-green-9 text-weight-bold">
            {{ ex.nome_tipo_treino }}
          </q-item-label>

          <q-item clickable :class="{ 'bg-green-1': ex.realizado }" @click="alternar(ex)">
            <q-item-section>
              <q-item-label :class="{ 'text-strike text-grey': ex.realizado }">
                {{ ex.nome_exercicio }}
              </q-item-label>
              <q-item-label caption>
                {{ ex.quantidade_series }} séries x {{ ex.quantidade_repeticoes }} repetições
              </q-item-label>
              <q-item-label v-if="ex.descricao_exercicio" caption>
                {{ ex.descricao_exercicio }}
              </q-item-label>
              <q-img v-if="ex.gif_exercicio" :src="ex.gif_exercicio" :alt="ex.nome_exercicio" fit="contain"
                height="180px" class="q-mt-sm" />
            </q-item-section>

            <q-item-section side>
              <q-icon :name="ex.realizado ? 'check_circle' : 'radio_button_unchecked'"
                :color="ex.realizado ? 'green' : 'grey'" size="md" />
            </q-item-section>
          </q-item>
        </template>
      </q-list>

      <q-btn class="full-width" color="green" size="lg" label="Finalizar treino" :loading="finalizando"
        @click="finalizar" />
    </template>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { salvar } from '../../services/academia_treino_execucao/salvar'
import { atualizarExercicio } from '../../services/academia_treino_execusao_exercicio/atualizarExercicio'
import { finalizarTreino } from '../../services/academia_treino_execucao/finalizarTreino'
import { ExercicioInterface } from "../interface/exercicioInterface"

const props = defineProps<{ id_tipo_treino_dia: string }>()

const router = useRouter()
const dados = ref<ExercicioInterface[]>([])
const carregando = ref(true)
const finalizando = ref(false)

onMounted(async () => {
  try {
    const resposta: any = await salvar({
      id_treino_dia: Number(props.id_tipo_treino_dia),
      data: new Date(),
      realizado: false
    })
    dados.value = Array.isArray(resposta) ? resposta : (resposta?.data ?? [])
  } catch (error) {
    console.error(error)
  } finally {
    carregando.value = false
  }
})

async function alternar(ex: ExercicioInterface) {
  const realizadoAnterior = ex.realizado

  ex.realizado = !ex.realizado

  try {
    await atualizarExercicio(ex.id_execucao_exercicio!)
  } catch (error) {
    ex.realizado = realizadoAnterior
    console.error(error)
  }
}

async function finalizar() {
  const id = dados.value[0]?.id_treino_execucao
  if (!id) {
    console.error('A API não retornou id_treino_execucao')
    return
  }

  finalizando.value = true
  try {
    await finalizarTreino(id)
    router.back()
  } catch (error) {
    console.error(error)
  } finally {
    finalizando.value = false
  }
}

</script>
