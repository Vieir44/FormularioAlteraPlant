"use client";

import { useState } from "react";

export default function AlterarPlantacao() {
  const [nome, setNome] = useState("");
  const [endereco, setEndereco] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [estufaAberta, setEstufaAberta] = useState(false);
  const [estufaFechada, setEstufaFechada] = useState(false);
  const [tipoCultivo, setTipoCultivo] = useState("");
  const [publico, setPublico] = useState(false);
  const [privado, setPrivado] = useState(false);

  function handleSalvar() {
    const dados = {
      nome,
      endereco,
      latitude,
      longitude,
      estufa:
        estufaAberta && !estufaFechada
          ? "Aberta"
          : !estufaAberta && estufaFechada
          ? "Fechada"
          : "Não definido",
      tipoCultivo,
      visibilidade: publico ? "Pública" : privado ? "Privada" : "Não definido",
    };

    console.log(dados);
  }

  function handleExcluir() {
    setNome("");
    setEndereco("");
    setLatitude("");
    setLongitude("");
    setEstufaAberta(false);
    setEstufaFechada(false);
    setTipoCultivo("");
    setPublico(false);
    setPrivado(false);
  }

  return (
    <div className="flex flex-col items-center w-full min-h-screen p-4">

      <div className="w-full max-w-md bg-[#fff8dd] p-4 rounded-lg shadow">
        <h2 className="text-center font-semibold text-lg mb-4">
          Alterar Plantações
        </h2>

        <div className="flex flex-col gap-3">

          {/* INPUTS COM HOVER */}
          <input
            className="p-2 border rounded bg-white hover:bg-gray-100 transition-colors"
            placeholder="Nome da Plantação"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            className="p-2 border rounded bg-white hover:bg-gray-100 transition-colors"
            placeholder="Endereço"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              className="p-2 border rounded bg-white hover:bg-gray-100 transition-colors"
              placeholder="Latitude"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
            />

            <input
              className="p-2 border rounded bg-white hover:bg-gray-100 transition-colors"
              placeholder="Longitude"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
            />
          </div>

          {/* TÍTULO EM NEGRITO */}
          <p className="font-semibold mt-2">Modelo de Estufa:</p>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={estufaAberta}
              onChange={() => {
                setEstufaAberta(!estufaAberta);
                if (!estufaAberta) setEstufaFechada(false);
              }}
            />
            <span>Aberta</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={estufaFechada}
              onChange={() => {
                setEstufaFechada(!estufaFechada);
                if (!estufaFechada) setEstufaAberta(false);
              }}
            />
            <span>Fechada</span>
          </div>

          {/* TÍTULO EM NEGRITO */}
          <p className="font-semibold mt-2">Qual a tipagem de seu plantio?</p>

          <input
            className="p-2 border rounded bg-white hover:bg-gray-100 transition-colors"
            placeholder="Tipo de cultivo"
            value={tipoCultivo}
            onChange={(e) => setTipoCultivo(e.target.value)}
          />

          {/* TÍTULO EM NEGRITO */}
          <p className="font-semibold mt-2">Você prefere que suas informações sejam:</p>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={publico}
              onChange={() => {
                setPublico(!publico);
                if (!publico) setPrivado(false);
              }}
            />
            <span>Públicas</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={privado}
              onChange={() => {
                setPrivado(!privado);
                if (!privado) setPublico(false);
              }}
            />
            <span>Privadas</span>
          </div>

          {/* BOTÕES COM HOVER */}
          <div className="flex justify-center gap-6 mt-4">
            <button
              className="bg-green-700 hover:bg-green-600 transition-colors text-white px-6 py-2 rounded"
              onClick={handleSalvar}
            >
              Salvar
            </button>

            <button
              className="bg-red-700 hover:bg-red-600 transition-colors text-white px-6 py-2 rounded"
              onClick={handleExcluir}
            >
              Excluir
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
