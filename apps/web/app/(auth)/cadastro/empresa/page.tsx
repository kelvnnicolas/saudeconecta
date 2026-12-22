"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FundoAuth } from "@/components/ui/FundoAuth";
import { CartaoVidroAuth } from "@/components/ui/CartaoVidroAuth";
import { CidadeEstadoFields } from "@/components/ui/CidadeEstadoFields";
import { MaterialIcon } from "@/components/ui/MaterialIcon";
import { CampoSenha, ChecklistSenha } from "@/components/ui/CampoSenha";
import { mensagemDeErroAuth } from "@/lib/erros-auth";
import { type CadastroEmpresaInput, cadastroEmpresaSchema } from "@/lib/validations/auth";
import { signUpAndEnsureSession } from "@/lib/supabase-client";
import { api } from "@/lib/api";
import type { TipoEmpresa } from "@/lib/types";
import { consumirEmailCadastro } from "@/lib/cadastro-prefill";

const TIPOS: { value: TipoEmpresa; label: string; icon: string }[] = [
  { value: "pessoa_fisica", label: "Família ou pessoa física", icon: "family_restroom" },
  { value: "clinica", label: "Clínica", icon: "local_hospital" },
  { value: "hospital", label: "Hospital", icon: "local_hospital" },
  { value: "homecare", label: "Empresa Home Care", icon: "domain" },
];

export default function CadastroEmpresaPage() {
  const router = useRouter();
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CadastroEmpresaInput>({
    resolver: zodResolver(cadastroEmpresaSchema),
    defaultValues: { tipo: "pessoa_fisica", cidade: "", estado: "" },
  });
  const tipoSelecionado = watch("tipo");

  // Vindo da landing: e-mail do cartão "comece pelo e-mail" (sessionStorage)
  // e tipo de empresa dos cards por contratante (?tipo=clinica etc.). Lido no
  // efeito, e não com useSearchParams, para a página continuar estática sem
  // precisar de Suspense.
  useEffect(() => {
    const tipo = new URLSearchParams(window.location.search).get("tipo");
    if (tipo && TIPOS.some((t) => t.value === tipo)) setValue("tipo", tipo as TipoEmpresa);
    const email = consumirEmailCadastro();
    if (email) setValue("email", email);
  }, [setValue]);

  async function onSubmit(data: CadastroEmpresaInput) {
    setErro(null);
    setEnviando(true);
    try {
      await signUpAndEnsureSession(data.email, data.password, "empresa");
      await api.syncProfile({
        papel: "empresa",
        nome: data.nome,
        telefone: data.telefone,
        cidade: data.cidade,
        estado: data.estado,
      });
      await api.updateOwnEmpresa({
        // Backend exige nome_fantasia não-vazio (NOT NULL) mesmo pra
        // pessoa_fisica — quando o campo fica em branco (opcional nesse
        // caso), usa o próprio nome da pessoa como nome de exibição.
        nome_fantasia: data.nomeFantasia?.trim() || data.nome,
        tipo: data.tipo,
        cidade: data.cidade,
        estado: data.estado,
      });
      router.push("/inicio");
    } catch (e) {
      setErro(mensagemDeErroAuth(e, "Não conseguimos concluir seu cadastro. Tente de novo."));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <FundoAuth variante="claro">
        <CartaoVidroAuth titulo="Cadastre-se para contratar" largo>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-space-md">

          <section className="flex flex-col gap-space-sm">
            <h2 className="font-title-md text-title-md text-on-surface">Tipo de contratante</h2>
            <div className="flex flex-wrap gap-space-xs">
              {TIPOS.map((t) => {
                const ativo = tipoSelecionado === t.value;
                return (
                  <button
                    type="button"
                    key={t.value}
                    onClick={() => setValue("tipo", t.value, { shouldValidate: true })}
                    className={`inline-flex items-center gap-1 px-space-sm py-1.5 rounded-full font-label-sm text-label-sm transition-colors ${
                      ativo ? "bg-primary-container text-on-primary" : "bg-surface-container-low text-on-surface"
                    }`}
                  >
                    <MaterialIcon name={t.icon} className="text-[16px]" />
                    {t.label}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="flex flex-col gap-space-sm">
            <label className="flex flex-col gap-1">
              <span className="font-label-md text-label-md text-on-surface">Seu nome</span>
              <input {...register("nome")} placeholder="ex: Mariana Silveira" className="h-12 px-space-md rounded-xl bg-surface-container-lowest neu-inset-sm" />
              {errors.nome && <span className="font-caption text-caption text-error">{errors.nome.message}</span>}
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label-md text-label-md text-on-surface">
                {tipoSelecionado === "pessoa_fisica" ? "Nome da família (opcional)" : "Nome da empresa"}
              </span>
              <input {...register("nomeFantasia")} placeholder={tipoSelecionado === "pessoa_fisica" ? "ex: Família Silveira" : "ex: Clínica Estar Home Care"} className="h-12 px-space-md rounded-xl bg-surface-container-lowest neu-inset-sm" />
              {errors.nomeFantasia && <span className="font-caption text-caption text-error">{errors.nomeFantasia.message}</span>}
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label-md text-label-md text-on-surface">E-mail</span>
              <input type="email" {...register("email")} placeholder="mariana@exemplo.com.br" className="h-12 px-space-md rounded-xl bg-surface-container-lowest neu-inset-sm" />
              {errors.email && <span className="font-caption text-caption text-error">{errors.email.message}</span>}
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label-md text-label-md text-on-surface">Telefone</span>
              <input {...register("telefone")} placeholder="(00) 00000-0000" className="h-12 px-space-md rounded-xl bg-surface-container-lowest neu-inset-sm" />
              {errors.telefone && <span className="font-caption text-caption text-error">{errors.telefone.message}</span>}
            </label>
            <div className="flex flex-col gap-space-xs">
              <label className="flex flex-col gap-1">
                <span className="font-label-md text-label-md text-on-surface">Senha</span>
                <CampoSenha autoComplete="new-password" {...register("password")} />
                {errors.password && <span className="font-caption text-caption text-error">{errors.password.message}</span>}
              </label>
              <ChecklistSenha senha={watch("password") ?? ""} />
              <label className="flex flex-col gap-1 mt-space-xs">
                <span className="font-label-md text-label-md text-on-surface">Confirme a senha</span>
                <CampoSenha autoComplete="new-password" {...register("confirmacao")} />
                {errors.confirmacao && <span className="font-caption text-caption text-error">{errors.confirmacao.message}</span>}
              </label>
            </div>
            <CidadeEstadoFields
              estado={watch("estado") ?? ""}
              cidade={watch("cidade") ?? ""}
              onChange={(campo, valor) => setValue(campo, valor, { shouldValidate: valor !== "", shouldDirty: true })}
              erro={errors.cidade?.message ?? errors.estado?.message}
            />
          </section>

          {erro && <p className="font-caption text-caption text-error bg-error-container rounded-lg p-space-sm">{erro}</p>}

          <button
            type="submit"
            disabled={enviando}
            className="vidro-acento h-12 rounded-full transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary font-label-md text-label-md disabled:opacity-60"
          >
            {enviando ? "Enviando..." : "Concluir cadastro"}
          </button>
          <span className="text-center font-body-md text-body-md text-on-surface-variant">
            Já tem conta? <Link href="/entrar" className="text-primary">Entrar</Link>
          </span>
        </form>
        </CartaoVidroAuth>
      </FundoAuth>
    </>
  );
}
