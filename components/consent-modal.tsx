"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
interface ConsentModalProps {
  onAccept: () => void
}

export function ConsentModal({ onAccept }: ConsentModalProps) {
  const { locale } = useLanguage()
  const isRu = locale === "ru"
  const dialogRef = useRef<HTMLDialogElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false)
  const [accepted, setAccepted] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    textRef.current?.focus({ preventScroll: true })
    return () => { if (dialog.open) dialog.close() }
  }, [])

  const keepFocusInside = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return
    const stops = event.currentTarget.querySelectorAll<HTMLElement>('[tabindex="0"], button:not(:disabled)')
    const first = stops[0]
    const last = stops[stops.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  const handleAccept = () => {
    if (!disclaimerAccepted) return
    localStorage.setItem("consentAccepted", "true")
    localStorage.setItem("pap_consent_accepted", "true")
    setAccepted(true)
    onAccept()
  }

  return (
    <dialog
      ref={dialogRef}
      lang={locale}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-lg overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)]"
      aria-modal="true"
      aria-labelledby="consent-title"
      aria-describedby="consent-instruction"
      onCancel={(event) => event.preventDefault()}
      onKeyDown={keepFocusInside}
    >
      <div className="flex max-h-[calc(100dvh-1rem-2px)] min-h-0 flex-col sm:max-h-[calc(100dvh-2rem-2px)]">
        <div className="shrink-0 border-b border-border px-4 py-3 sm:px-6">
          <h2 id="consent-title" className="text-xl font-semibold text-foreground">
            {isRu ? "Предупреждение" : "Disclaimer"}
          </h2>
          <p id="consent-instruction" className="mt-1 text-sm text-muted-foreground">
            {isRu ? "Прочитайте и примите условия, чтобы продолжить." : "Please review and accept to continue."}
          </p>
        </div>
        <div
          ref={textRef}
          tabIndex={0}
          role="region"
          aria-label={isRu ? "Текст предупреждения" : "Disclaimer text"}
          className="mx-3 my-2 min-h-0 max-h-[280px] flex-auto overflow-y-auto overscroll-contain break-words rounded-lg border border-border bg-muted/30 p-3 text-sm leading-relaxed text-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring sm:mx-6 sm:my-4 sm:p-4"
        >
          <div className="space-y-4">
            <section>
              <h3 className="mb-2 font-semibold text-foreground">{isRu ? "Предупреждение" : <>Disclaimer</>}</h3>
              <p>
                {isRu ? "Настоящее предупреждение распространяется на использование https://www.pure-amino-peptides.com/ («Сайт»), на любые товары, приобретённые у Pure Aminos («Компания», «мы», «нас», «наш»), и на всю информацию, размещённую на Сайте или предоставленную через него." : <>This Disclaimer applies to the use of https://www.pure-amino-peptides.com/ (&ldquo;Website&rdquo;), any products purchased from Pure Aminos (&ldquo;Company&rdquo;, &ldquo;We&rdquo;, &ldquo;Us&rdquo;, &ldquo;Our&rdquo;), and any information provided on or through the Website.</>}
              </p>
              <p className="mt-2">
                {isRu ? "Заходя на Сайт или используя его, вы («Пользователь») подтверждаете, что принимаете условия настоящего предупреждения." : <>By accessing or using the Website, You (&ldquo;User&rdquo;) acknowledge and agree to the terms outlined in this Disclaimer.</>}
              </p>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "1. Только для исследований" : <>1. Research Use Only</>}</h4>
              <p>{isRu ? "Все товары, продаваемые Pure Aminos, предназначены исключительно для лабораторных, научных и исследовательских целей." : <>All products sold by Pure Aminos are intended strictly for laboratory, scientific, and research purposes only.</>}</p>
              <p className="mt-2">
                {isRu ? "Товары разрешается использовать только в рамках лабораторных процессов. Они не предназначены для личного, клинического, ветеринарного, диагностического или терапевтического применения, а также для применения in vivo." : <>Products must remain within laboratory workflows and are not intended for personal, clinical, veterinary, diagnostic, therapeutic, or in vivo use.</>}
              </p>
              <p className="mt-2">
                {isRu ? "Все соединения поставляются как химические вещества для исследований и не предназначены для применения у людей." : <>All compounds are provided as research chemicals and are not for human use.</>}
              </p>
              <p className="mt-2">
                {isRu ? "Пользователь несёт полную ответственность за соблюдение всех применимых законов и правил, регулирующих покупку, владение и использование химических веществ для исследований." : <>User assumes full responsibility for compliance with all applicable laws and regulations regarding purchase, possession, and use of research chemicals.</>}
              </p>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "2. Отсутствие медицинских рекомендаций и заявлений о пользе для здоровья" : <>2. No Medical Advice or Health Claims</>}</h4>
              <p>{isRu ? "Информация на https://www.pure-amino-peptides.com/ предоставляется исключительно в образовательных и информационных целях." : <>Information on https://www.pure-amino-peptides.com/ is provided for educational and informational purposes only.</>}</p>
              <p className="mt-2">{isRu ? "Ничто на Сайте не должно толковаться как:" : <>Nothing on the Website should be interpreted as:</>}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>{isRu ? "Медицинская консультация" : <>Medical advice</>}</li>
                <li>{isRu ? "Рекомендации по вопросам здоровья" : <>Health guidance</>}</li>
                <li>{isRu ? "Рекомендации по диагностике или лечению" : <>Diagnosis or treatment recommendations</>}</li>
                <li>{isRu ? "Утверждение, что какой-либо товар может излечить, облегчить, лечить или предотвратить какое-либо заболевание" : <>A claim that any product can cure, mitigate, treat, or prevent any disease</>}</li>
                <li>{isRu ? "Рекомендации по личному или клиническому применению" : <>Suggestions for personal or clinical use</>}</li>
              </ul>
              <p className="mt-2">
                {isRu ? "За медицинскими или научными рекомендациями всегда обращайтесь к лицензированным специалистам. Pure Aminos не предоставляет профессиональных медицинских, фармацевтических или ветеринарных консультаций." : <>Always consult licensed professionals for medical or scientific guidance. Pure Aminos does not provide professional medical, pharmaceutical, or veterinary advice.</>}
              </p>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "3. Отсутствие одобрения FDA" : <>3. Not FDA Approved</>}</h4>
              <p>{isRu ? "Если прямо не указано иное:" : <>Unless explicitly stated otherwise:</>}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>{isRu ? "Товары, продаваемые Pure Aminos, не проходили оценку и не были одобрены Управлением по контролю качества пищевых продуктов и лекарственных средств США (FDA)." : <>Products sold by Pure Aminos have not been evaluated or approved by the U.S. Food and Drug Administration (FDA).</>}</li>
                <li>{isRu ? "Товары не предназначены для диагностики, лечения, излечения или профилактики каких-либо заболеваний или состояний." : <>Products are not intended to diagnose, treat, cure, or prevent any illness or condition.</>}</li>
                <li>{isRu ? "Товары не считаются биологически активными добавками, лекарственными препаратами, пищевыми добавками, косметическими ингредиентами или терапевтическими соединениями." : <>Products are not considered dietary supplements, drugs, food additives, cosmetic ingredients, or therapeutic compounds.</>}</li>
              </ul>
              <p className="mt-2">
                {isRu ? "Все упоминания возможных свойств соединений носят исключительно информационный характер и не подразумевают пригодности для применения у людей." : <>Any reference to potential properties of compounds is strictly informational and does not imply suitability for human use.</>}
              </p>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "4. Ответственность Пользователя и принятие рисков" : <>4. User Responsibility and Assumption of Risk</>}</h4>
              <p>{isRu ? "Покупая или используя товары Pure Aminos, Пользователь подтверждает и принимает следующее:" : <>By purchasing or using products from Pure Aminos, User acknowledges and agrees that:</>}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>{isRu ? "Пользователь обладает необходимыми знаниями и квалификацией для работы с материалами исследовательского класса." : <>They are knowledgeable and qualified to handle research-grade materials.</>}</li>
                <li>{isRu ? "Пользователь будет применять все товары исключительно в законных лабораторных исследованиях." : <>They will use all products only for lawful laboratory research applications.</>}</li>
                <li>{isRu ? "Пользователь полностью понимает риски и опасности, связанные с работой с химическими и биологическими материалами." : <>They fully understand the risks and hazards associated with handling chemical and biological materials.</>}</li>
                <li>{isRu ? "Пользователь несёт всю ответственность за ненадлежащее использование, неправильное обращение или хранение товаров." : <>They assume all liability and responsibility for misuse, mishandling, or improper storage of products.</>}</li>
              </ul>
              <p className="mt-2">{isRu ? "Pure Aminos не несёт ответственности за ущерб, убытки, травмы или правовые последствия, возникшие вследствие:" : <>Pure Aminos is not liable for any damages, loss, injury, or legal consequences resulting from:</>}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>{isRu ? "Несоблюдения правил безопасного обращения" : <>Failure to follow safe handling protocols</>}</li>
                <li>{isRu ? "Ненадлежащего использования товаров" : <>Misuse of products</>}</li>
                <li>{isRu ? "Нарушения настоящего предупреждения или Условий использования" : <>Violation of this Disclaimer or the Terms & Conditions</>}</li>
                <li>{isRu ? "Использования товаров не по назначению" : <>Use of products in a manner inconsistent with their intended purpose</>}</li>
              </ul>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "5. Точность информации" : <>5. Accuracy of Information</>}</h4>
              <p>{isRu ? "Pure Aminos прилагает разумные усилия, чтобы информация на Сайте была точной и актуальной. Однако:" : <>Pure Aminos makes reasonable efforts to provide accurate and up-to-date information on the Website. However:</>}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>{isRu ? "Мы не гарантируем точность, полноту, достоверность или пригодность какой-либо информации." : <>We make no guarantee regarding accuracy, completeness, reliability, or suitability of any information.</>}</li>
                <li>{isRu ? "Описания товаров, технические паспорта и научные ссылки приведены исключительно в контексте исследований." : <>Product descriptions, data sheets, and scientific references are for research context only.</>}</li>
                <li>{isRu ? "Информация может быть изменена, обновлена или исправлена в любое время без предварительного уведомления." : <>Information may be changed, updated, or modified at any time without notice.</>}</li>
              </ul>
              <p className="mt-2">
                {isRu ? "Пользователь соглашается, что Pure Aminos не несёт ответственности за ошибки, упущения или последствия использования информации с Сайта." : <>User agrees that Pure Aminos shall not be liable for any errors, omissions, or reliance on Website content.</>}
              </p>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "6. Отсутствие гарантий результата" : <>6. No Guarantee of Results</>}</h4>
              <p>
                {isRu ? "Все приведённые научные данные, сведения о характеристиках и ссылки на эксперименты служат только для иллюстрации. Они не гарантируют эффективность или результат и не подтверждают, что результаты можно воспроизвести в других условиях. Pure Aminos не гарантирует характеристики, чистоту или пригодность товаров сверх прямо указанных сведений." : <>Any scientific data, performance information, or experimental references provided are illustrative only, not guarantees of efficacy or outcome, and not assurances that results can be recreated under different conditions. Pure Aminos does not guarantee performance, purity, or suitability of products beyond what is disclosed.</>}
              </p>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "7. Сторонние ссылки и внешние ресурсы" : <>7. Third-Party Links and External Resources</>}</h4>
              <p>
                {isRu ? "На Сайте могут быть ссылки на сторонние сайты или ресурсы. Pure Aminos не одобряет и не контролирует сторонний контент, не отвечает за точность информации или правила конфиденциальности внешних сайтов и не несёт ответственности за ущерб, возникший при использовании сторонних сервисов." : <>The Website may contain links to third-party websites or resources. Pure Aminos does not endorse or control third-party content, is not responsible for accuracy or privacy practices of external sites, and is not liable for damages arising from use of third-party services.</>}
              </p>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "8. Соблюдение законодательства" : <>8. Legal Compliance</>}</h4>
              <p>{isRu ? "Пользователь соглашается со следующим:" : <>User agrees that:</>}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>{isRu ? "Пользователь самостоятельно отвечает за знание законов и правил, действующих в его юрисдикции." : <>They are solely responsible for understanding applicable laws and regulations in their jurisdiction.</>}</li>
                <li>{isRu ? "Приобретённые товары будут использоваться только с соблюдением федеральных, региональных и местных норм." : <>Products purchased will only be used in compliance with federal, state, and local regulations.</>}</li>
                <li>{isRu ? "Pure Aminos не делает заявлений о законности владения или использования товаров за пределами США." : <>Pure Aminos makes no representation regarding the legality of possessing or using products outside the United States.</>}</li>
              </ul>
              <p className="mt-2">
                {isRu ? "За любое нарушение закона, возникшее вследствие покупки или использования товаров, отвечает исключительно Пользователь." : <>Any violation of law resulting from User&rsquo;s purchase or use of products is the User&rsquo;s sole responsibility.</>}
              </p>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "9. Ограничение ответственности" : <>9. Limitation of Liability</>}</h4>
              <p>
                {isRu ? "В максимальной степени, допустимой законом, Pure Aminos и её аффилированные лица не несут ответственности за прямой или косвенный ущерб, травмы, убытки или расходы, связанные с использованием или ненадлежащим использованием товаров, включая неправильное обращение, несанкционированное использование, нарушение исследовательских протоколов или несоблюдение требований безопасности." : <>To the fullest extent permitted by law, Pure Aminos and its affiliates shall not be liable for any direct or indirect damages, injuries, losses, or expenses arising from use or misuse of products, including improper handling, unauthorized use, violation of research protocols, or failure to follow safety guidelines.</>}
              </p>
            </section>
  
            <section>
              <h4 className="mb-1 font-semibold text-foreground">{isRu ? "10. Согласие" : <>10. Consent</>}</h4>
              <p>
                {isRu ? "Используя Сайт или покупая товары Pure Aminos, вы подтверждаете и соглашаетесь, что прочитали, поняли и приняли настоящее предупреждение, имеете законное право покупать и использовать химические вещества для исследований и принимаете на себя все риски, связанные с обращением с такими материалами. Если вы не согласны с настоящим предупреждением, вы не должны пользоваться Сайтом или покупать товары." : <>By using the Website or purchasing products from Pure Aminos, You acknowledge and agree that You have read, understood, and accepted this Disclaimer; that You are legally permitted to purchase and use research chemicals; and that You assume all risks associated with handling such materials. If You do not agree with this Disclaimer, you must not use the Website or purchase products.</>}
              </p>
            </section>
          </div>
        </div>
        <div className="shrink-0 space-y-2 px-4 pb-3 sm:space-y-3 sm:px-6 sm:pb-4">
          <label htmlFor="disclaimer-checkbox" className="group flex w-fit cursor-pointer items-start gap-3">
            <Checkbox
              id="disclaimer-checkbox"
              checked={disclaimerAccepted}
              onCheckedChange={(checked) => setDisclaimerAccepted(checked === true)}
              className="mt-0.5"
            />
            <span className="text-sm leading-tight text-foreground group-hover:text-foreground/80">
              {isRu ? "Я прочитал(а) предупреждение и принимаю его условия." : "I have read and agree to this Disclaimer."}
            </span>
          </label>
          <div className="flex justify-end">
            <Button
              type="button"
              onClick={handleAccept}
              className="min-h-11 w-full whitespace-normal bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
              disabled={accepted || !disclaimerAccepted}
            >
              {isRu ? "Принять и продолжить" : "Accept & Continue"}
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
