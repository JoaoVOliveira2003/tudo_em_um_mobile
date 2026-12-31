<template>
  <q-page class="pagina-treino" padding>
    <div v-if="carregando" class="row justify-center q-pa-xl">
      <q-spinner color="green-8" size="48px" />
    </div>

    <div v-else-if="!dados.length" class="estado-vazio">
      <q-icon name="fitness_center" size="42px" color="green-8" />
      <div class="estado-vazio-titulo">Nenhum exercício encontrado</div>
      <div class="estado-vazio-texto">
        Não existem exercícios cadastrados para este treino.
      </div>
    </div>

    <template v-else>
      <div class="cabecalho-treino">
        <div class="cabecalho-legenda">SEU TREINO DE HOJE</div>

        <div class="treino-titulo">
          {{ dados[0]?.nome_treino_dia }}
        </div>

        <div class="progresso-info">
          <span>
            {{dados.filter((e) => e.realizado).length}} de {{ dados.length }} exercícios concluídos
          </span>

          <span class="progresso-percentual">
            {{Math.round((dados.filter((e) => e.realizado).length / dados.length) * 100)}}%
          </span>
        </div>

        <q-linear-progress :value="dados.filter((e) => e.realizado).length / dados.length" color="green-8"
          track-color="green-1" rounded size="9px" class="barra-progresso" />
      </div>

      <div class="lista-treino">
        <template v-for="(ex, i) in dados" :key="ex.id_execucao_exercicio">
          <div v-if="ex.nome_tipo_treino !== dados[i - 1]?.nome_tipo_treino" class="grupo-muscular">
            <div class="grupo-linha" />
            <span>{{ ex.nome_tipo_treino }}</span>
            <div class="grupo-linha" />
          </div>

          <q-card flat bordered class="card-exercicio" :class="{ 'card-exercicio--realizado': ex.realizado }">
            <q-item clickable :ripple="false" class="item-exercicio" @click="alternar(ex)">
              <q-item-section>
                <q-item-label class="exercicio-nome" :class="{ 'exercicio-nome--realizado': ex.realizado }">
                  {{ ex.nome_exercicio }}
                </q-item-label>

                <q-item-label caption class="exercicio-serie">
                  {{ ex.quantidade_series }} séries
                  <span class="separador-texto">·</span>
                  {{ ex.quantidade_repeticoes }} repetições
                </q-item-label>
              </q-item-section>

              <q-item-section side>
                <q-icon :name="ex.realizado ? 'check_circle' : 'radio_button_unchecked'"
                  :color="ex.realizado ? 'green-8' : 'grey-5'" size="26px" />
              </q-item-section>
            </q-item>

            <div v-if="ex.descricao_exercicio" class="exercicio-descricao">
              {{ ex.descricao_exercicio }}
            </div>

            <q-img v-if="ex.gif_exercicio" :src="ex.gif_exercicio" :alt="ex.nome_exercicio" fit="contain" height="190px"
              class="exercicio-gif" />
          </q-card>
        </template>
      </div>

      <div class="rodape-treino">
        <q-btn unelevated no-caps class="botao-finalizar" label="Finalizar treino" icon="check_circle" size="lg"
          :loading="finalizando" @click="finalizar" />
      </div>
    </template>
  </q-page>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { salvar } from '../../services/academia_treino_execucao/salvar'
import { atualizarExercicio } from '../../services/academia_treino_execusao_exercicio/atualizarExercicio'
import { finalizarTreino } from '../../services/academia_treino_execucao/finalizarTreino'
import { ExercicioInterface } from '../interface/exercicioInterface'
import "../css/academia.scss"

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
