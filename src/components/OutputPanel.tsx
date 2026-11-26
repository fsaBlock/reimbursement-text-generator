import { useState } from 'react'

type CopyableTextBlockProps = {
  label?: string
  text: string
  placeholder: string
  minHeightClass?: string
}

function CopyableTextBlock({
  label,
  text,
  placeholder,
  minHeightClass = 'min-h-32',
}: CopyableTextBlockProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        {label ? <p className="text-xs text-faint">{label}</p> : <span />}
        <button
          type="button"
          disabled={!text}
          onClick={handleCopy}
          className="btn disabled:cursor-not-allowed disabled:opacity-40"
        >
          {copied ? 'คัดลอกแล้ว' : 'คัดลอก'}
        </button>
      </div>
      <p
        className={`${minHeightClass} rounded-xl border border-dashed px-4 py-3 text-sm leading-7 whitespace-pre-wrap ${
          text
            ? 'border-line bg-ink/50 text-fg'
            : 'border-line bg-ink/30 text-faint'
        }`}
      >
        {text || placeholder}
      </p>
    </div>
  )
}

type Props = {
  text: string
}

export function OutputPanel({ text }: Props) {
  return (
    <div className="card sticky top-4 border-accent/20 bg-panel-2">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-fg">ข้อความที่สร้าง</h3>
        <p className="text-xs text-faint">พร้อมวางในระบบเบิก</p>
      </div>
      <CopyableTextBlock
        text={text}
        placeholder="กดปุ่มสร้างข้อความ ผลลัพธ์จะอยู่ตรงนี้"
      />
    </div>
  )
}

type SplitLegOutputProps = {
  combined: string
  outLeg: string
  backLeg: string
}

export function SplitLegOutputPanel({ combined, outLeg, backLeg }: SplitLegOutputProps) {
  return (
    <div className="card sticky top-4 border-accent/20 bg-panel-2">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-fg">ข้อความที่สร้าง</h3>
        <p className="text-xs text-faint">พร้อมวางในระบบเบิก</p>
      </div>
      <CopyableTextBlock
        label="รวมไป–กลับ"
        text={combined}
        placeholder="กดปุ่มสร้างข้อความ ผลลัพธ์จะอยู่ตรงนี้"
      />
      <div className="mt-5 border-t border-line pt-4">
        <p className="mb-3 text-xs font-semibold tracking-wide text-accent">แยกตามขา</p>
        <div className="grid gap-4">
          <CopyableTextBlock
            label="ขาไป"
            text={outLeg}
            placeholder="ข้อความขาไปจะอยู่ตรงนี้"
            minHeightClass="min-h-20"
          />
          <CopyableTextBlock
            label="ขากลับ"
            text={backLeg}
            placeholder="ข้อความขากลับจะอยู่ตรงนี้"
            minHeightClass="min-h-20"
          />
        </div>
      </div>
    </div>
  )
}
