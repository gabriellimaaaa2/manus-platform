import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Play, 
  Download, 
  Copy, 
  Eye, 
  Code2,
  FileText,
  Palette
} from 'lucide-react'

const CodePreview = ({ code, onDownload }) => {
  const [activeView, setActiveView] = useState('preview')
  const [copiedCode, setCopiedCode] = useState(false)
  const iframeRef = useRef(null)

  useEffect(() => {
    if (code && iframeRef.current && activeView === 'preview') {
      const iframe = iframeRef.current
      const doc = iframe.contentDocument || iframe.contentWindow.document
      
      // Extrair HTML, CSS e JS do código
      const htmlMatch = code.match(/```html\n([\s\S]*?)\n```/) || code.match(/```\n([\s\S]*?)\n```/)
      const cssMatch = code.match(/```css\n([\s\S]*?)\n```/)
      const jsMatch = code.match(/```javascript\n([\s\S]*?)\n```/) || code.match(/```js\n([\s\S]*?)\n```/)
      
      let htmlContent = htmlMatch ? htmlMatch[1] : ''
      let cssContent = cssMatch ? cssMatch[1] : ''
      let jsContent = jsMatch ? jsMatch[1] : ''

      // Se não encontrar blocos de código separados, assumir que é HTML completo
      if (!htmlMatch && !cssMatch && !jsMatch) {
        const codeBlocks = code.match(/```[\s\S]*?```/g)
        if (codeBlocks && codeBlocks.length > 0) {
          htmlContent = codeBlocks[0].replace(/```[\w]*\n?/, '').replace(/\n?```$/, '')
        }
      }

      // Criar documento HTML completo
      const fullHtml = `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Preview</title>
          <style>
            body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
            ${cssContent}
          </style>
        </head>
        <body>
          ${htmlContent}
          <script>
            ${jsContent}
          </script>
        </body>
        </html>
      `

      doc.open()
      doc.write(fullHtml)
      doc.close()
    }
  }, [code, activeView])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedCode(true)
      setTimeout(() => setCopiedCode(false), 2000)
    } catch (err) {
      console.error('Erro ao copiar código:', err)
    }
  }

  const downloadCode = () => {
    if (onDownload) {
      onDownload()
    } else {
      const blob = new Blob([code], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'codigo-gerado.html'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    }
  }

  const extractCodeStats = () => {
    const htmlLines = (code.match(/```html[\s\S]*?```/) || [''])[0].split('\n').length - 3
    const cssLines = (code.match(/```css[\s\S]*?```/) || [''])[0].split('\n').length - 3
    const jsLines = (code.match(/```javascript[\s\S]*?```/) || code.match(/```js[\s\S]*?```/) || [''])[0].split('\n').length - 3
    
    return {
      html: Math.max(0, htmlLines),
      css: Math.max(0, cssLines),
      js: Math.max(0, jsLines),
      total: code.split('\n').length
    }
  }

  const stats = code ? extractCodeStats() : { html: 0, css: 0, js: 0, total: 0 }

  if (!code) {
    return (
      <Card className="bg-slate-800 border-purple-400">
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-center text-purple-300">
            <Code2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Nenhum código gerado ainda</p>
            <p className="text-sm opacity-70">O código aparecerá aqui após a geração</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="flex space-x-2">
        {stats.html > 0 && (
          <Badge variant="secondary" className="bg-orange-600 text-white">
            <FileText className="w-3 h-3 mr-1" />
            HTML: {stats.html}
          </Badge>
        )}
        {stats.css > 0 && (
          <Badge variant="secondary" className="bg-blue-600 text-white">
            <Palette className="w-3 h-3 mr-1" />
            CSS: {stats.css}
          </Badge>
        )}
        {stats.js > 0 && (
          <Badge variant="secondary" className="bg-yellow-600 text-white">
            <Code2 className="w-3 h-3 mr-1" />
            JS: {stats.js}
          </Badge>
        )}
        <Badge variant="outline" className="text-purple-300 border-purple-400">
          Total: {stats.total} linhas
        </Badge>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-2">
          <Button
            onClick={() => setActiveView('preview')}
            variant={activeView === 'preview' ? 'default' : 'outline'}
            size="sm"
            className={activeView === 'preview' ? 'bg-purple-600' : 'text-white border-purple-400'}
          >
            <Eye className="w-4 h-4 mr-1" />
            Preview
          </Button>
          <Button
            onClick={() => setActiveView('code')}
            variant={activeView === 'code' ? 'default' : 'outline'}
            size="sm"
            className={activeView === 'code' ? 'bg-purple-600' : 'text-white border-purple-400'}
          >
            <Code2 className="w-4 h-4 mr-1" />
            Código
          </Button>
        </div>
        
        <div className="flex space-x-2">
          <Button
            onClick={copyToClipboard}
            variant="outline"
            size="sm"
            className="text-white border-purple-400"
          >
            <Copy className="w-4 h-4 mr-1" />
            {copiedCode ? 'Copiado!' : 'Copiar'}
          </Button>
          <Button
            onClick={downloadCode}
            variant="outline"
            size="sm"
            className="text-white border-purple-400"
          >
            <Download className="w-4 h-4 mr-1" />
            Download
          </Button>
        </div>
      </div>

      {/* Content */}
      <Card className="bg-slate-800 border-purple-400">
        <CardContent className="p-0">
          {activeView === 'preview' ? (
            <div className="bg-white rounded-lg overflow-hidden">
              <iframe
                ref={iframeRef}
                className="w-full h-96 border-0"
                title="Code Preview"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          ) : (
            <div className="h-96 overflow-auto">
              <pre className="text-sm text-purple-100 bg-slate-900 p-4 h-full overflow-auto">
                <code>{code}</code>
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default CodePreview
