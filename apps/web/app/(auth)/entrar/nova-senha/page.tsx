"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FundoAuth } from "@/components/ui/FundoAuth";
import { CartaoVidroAuth } from "@/components/ui/CartaoVidroAuth";
import { CampoSenha, ChecklistSenha } from "@/components/ui/CampoSenha";
import { type NovaSenhaInput, novaSenhaSchema } from "@/lib/validations/auth";
import { mensagemDeErroAuth } from "@/lib/erros-auth";
import { getSession, onAuthStateChange, updatePassword } from "@/lib/supabase-client";

export default function NovaSenhaPage() {
  const router = useRouter();
  const [sessaoPronta, setSessaoPronta] = useState<boolean | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<NovaSenhaInput>({ resolver: zodResolver(novaSenhaSchema) });

  // O link do e-mail traz a sessão de recuperação no hash da URL; o cliente
  // Supabase a processa de forma assíncrona. Sem sessão depois de uns segundos,
  // o link é inválido ou expirou.
  useEffect(() => {
    let ativo = true;
    const cancelar = onAuthStateChange((session) => {
      if (ativo && session) setSessaoPronta(true);
    });
    getSession().then((session) => {
      if (ativo && session) setSessaoPronta(true);
    });
    const limite = setTimeout(() => {
      if (ativo) setSessaoPronta((atual) => atual ?? false);
    }, 4000);
    return () => {
      ativo = false;
      cancelar();
      clearTimeout(limite);
    };
  }, []);

  async function onSubmit(data: NovaSenhaInput) {
    setErro(null);
    setEnviando(true);
    try {
      await updatePassword(data.password);
      router.push("/inicio");
    } catch (e) {
      setErro(mensagemDeErroAuth(e, "Não conseguimos salvar a nova senha. Tente de novo ou peça um novo link."));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <FundoAuth variante="claro">
      <CartaoVidroAuth titulo="Nova senha">
      {sessaoPronta === null && (
        <p className="text-center font-body-md text-body-md text-on-surface-variant">Validando o link...</p>
      )}

      {sessaoPronta === false && (
        <div className="flex flex-col gap-space-sm text-center">
          <p className="font-body-md text-body-md text-on-surface">
            Este link é inválido ou expirou. Peça um novo para continuar.
          </p>
          <Link href="/entrar/esqueci-senha" className="font-label-md text-label-md text-primary">Pedir novo link</Link>
        </div>
      )}

      {sessaoPronta && (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-space-sm">
          <label className="flex flex-col gap-1">
            <span className="font-label-md text-label-md text-on-surface">Nova senha</span>
            <CampoSenha autoComplete="new-password" {...register("password")} />
            {errors.password && <span className="font-caption text-caption text-error">{errors.password.message}</span>}
          </label>
          <ChecklistSenha senha={watch("password") ?? ""} />
          <label className="flex flex-col gap-1">
            <span className="font-label-md text-label-md text-on-surface">Confirme a nova senha</span>
            <CampoSenha autoComplete="new-password" {...register("confirmacao")} />
            {errors.confirmacao && <span className="font-caption text-caption text-error">{errors.confirmacao.message}</span>}
          </label>

          {erro && <p className="font-caption text-caption text-error bg-error-container rounded-lg p-space-sm">{erro}</p>}

          <button
            type="submit"
            disabled={enviando}
            className="vidro-acento h-12 rounded-full transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary font-label-md text-label-md disabled:opacity-60"
          >
            {enviando ? "Salvando..." : "Salvar nova senha"}
          </button>
        </form>
      )}
      </CartaoVidroAuth>
    </FundoAuth>
  );
}
