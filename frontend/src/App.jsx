import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { ScrollArea } from '@/components/ui/scroll-area.jsx'
import CodePreview from './components/CodePreview.jsx'
import ProjectGenerator from './components/ProjectGenerator.jsx'
import { 
  Mic, 
  MicOff, 
  Send, 
  Code, 
  Globe, 
  Sparkles, 
  MessageSquare,
  FileCode,
  Palette,
  Database,
  Settings,
  Play,
  Download,
  Github,
  Wand2,
  Zap
} from 'lucide-react'
import './App.css'

function App() {
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('chat')
  const [generatedCode, setGeneratedCode] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  
  const recognitionRef = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    // Inicializar reconhecimento de voz
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true
      recognitionRef.current.lang = 'pt-BR'

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = ''
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript
          }
        }
        if (finalTranscript) {
          setInputText(prev => prev + finalTranscript)
        }
      }

      recognitionRef.current.onerror = (event) => {
        console.error('Erro no reconhecimento de voz:', event.error)
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Reconhecimento de voz não suportado neste navegador')
      return
    }

    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      recognitionRef.current.start()
      setIsListening(true)
    }
  }

  const sendMessage = async () => {
    if (!inputText.trim() || !apiKey.trim()) {
      if (!apiKey.trim()) {
        alert('Por favor, configure sua chave da API OpenAI nas configurações')
        setShowSettings(true)
      }
      return
    }

    const userMessage = { role: 'user', content: inputText, timestamp: new Date() }
    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsLoading(true)

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: 'Você é um assistente de IA especializado em desenvolvimento web e programação. Responda em português brasileiro. Quando solicitado para criar código, forneça exemplos completos e funcionais.'
            },
            ...messages.slice(-10), // Últimas 10 mensagens para contexto
            userMessage
          ],
          max_tokens: 2000,
          temperature: 0.7
        })
      })

      const data = await response.json()
      
      if (data.error) {
        throw new Error(data.error.message)
      }

      const aiMessage = {
        role: 'assistant',
        content: data.choices[0].message.content,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])

      // Se a resposta contém código, extrair e mostrar na aba de código
      const codeMatch = aiMessage.content.match(/```[\s\S]*?```/g)
      if (codeMatch) {
        setGeneratedCode(codeMatch.join('\n\n'))
        setActiveTab('code')
      }

    } catch (error) {
      console.error('Erro ao enviar mensagem:', error)
      const errorMessage = {
        role: 'assistant',
        content: `Erro: ${error.message}. Verifique sua chave da API e tente novamente.`,
        timestamp: new Date(),
        isError: true
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const createWebsite = () => {
    const prompt = "Crie um website completo e moderno com HTML, CSS e JavaScript. Inclua uma página inicial atrativa, seções sobre, serviços e contato. Use design responsivo e animações suaves."
    setInputText(prompt)
    sendMessage()
  }

  const createApp = () => {
    const prompt = "Crie uma aplicação web interativa usando React. Inclua funcionalidades como formulários, navegação, estado global e componentes reutilizáveis. Faça algo útil e interessante."
    setInputText(prompt)
    sendMessage()
  }

  const downloadCode = () => {
    if (!generatedCode) return
    
    const blob = new Blob([generatedCode], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'codigo-gerado.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto p-4 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Plataforma Manus</h1>
              <p className="text-purple-200">IA Integrada para Desenvolvimento</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSettings(!showSettings)}
              className="text-white border-purple-400 hover:bg-purple-800"
            >
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </Button>
            <Badge variant="secondary" className="bg-green-600 text-white">
              Online
            </Badge>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <Card className="mb-6 bg-slate-800 border-purple-400">
            <CardHeader>
              <CardTitle className="text-white">Configurações da API</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-purple-200">Chave da API OpenAI</label>
                  <Textarea
                    placeholder="sk-..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="mt-1 bg-slate-700 border-purple-400 text-white"
                    rows={2}
                  />
                  <p className="text-xs text-purple-300 mt-1">
                    Sua chave da API é armazenada localmente e nunca enviada para nossos servidores.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Button
            onClick={createWebsite}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white p-6 h-auto flex-col space-y-2"
          >
            <Globe className="w-8 h-8" />
            <span>Criar Website</span>
          </Button>
          <Button
            onClick={createApp}
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white p-6 h-auto flex-col space-y-2"
          >
            <Code className="w-8 h-8" />
            <span>Criar App</span>
          </Button>
          <Button
            onClick={() => setActiveTab('generator')}
            className="bg-gradient-to-r from-pink-600 to-pink-700 hover:from-pink-700 hover:to-pink-800 text-white p-6 h-auto flex-col space-y-2"
          >
            <Wand2 className="w-8 h-8" />
            <span>Gerador Pro</span>
          </Button>
          <Button
            onClick={() => {
              setInputText('Crie um dashboard moderno com gráficos interativos, métricas em tempo real e design responsivo usando HTML, CSS e JavaScript.')
              sendMessage()
            }}
            className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white p-6 h-auto flex-col space-y-2"
          >
            <Zap className="w-8 h-8" />
            <span>Dashboard</span>
          </Button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Panel */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] bg-slate-800 border-purple-400">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Chat com IA
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col h-full p-0">
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.length === 0 && (
                      <div className="text-center text-purple-300 py-8">
                        <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>Olá! Sou sua IA assistente para desenvolvimento.</p>
                        <p>Como posso ajudá-lo hoje?</p>
                      </div>
                    )}
                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-3 ${
                            message.role === 'user'
                              ? 'bg-purple-600 text-white'
                              : message.isError
                              ? 'bg-red-600 text-white'
                              : 'bg-slate-700 text-purple-100'
                          }`}
                        >
                          <pre className="whitespace-pre-wrap font-sans text-sm">
                            {message.content}
                          </pre>
                          <div className="text-xs opacity-70 mt-1">
                            {message.timestamp.toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-slate-700 text-purple-100 rounded-lg p-3">
                          <div className="flex items-center space-x-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-400"></div>
                            <span>Pensando...</span>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
                
                {/* Input Area */}
                <div className="border-t border-purple-400 p-4">
                  <div className="flex space-x-2">
                    <Textarea
                      placeholder="Digite sua mensagem ou use o microfone..."
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1 bg-slate-700 border-purple-400 text-white resize-none"
                      rows={2}
                    />
                    <div className="flex flex-col space-y-2">
                      <Button
                        onClick={toggleListening}
                        variant={isListening ? "destructive" : "secondary"}
                        size="sm"
                        className="w-10 h-10 p-0"
                      >
                        {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                      </Button>
                      <Button
                        onClick={sendMessage}
                        disabled={!inputText.trim() || isLoading}
                        className="w-10 h-10 p-0 bg-purple-600 hover:bg-purple-700"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Side Panel */}
          <div>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4 bg-slate-800">
                <TabsTrigger value="chat" className="text-white">Chat</TabsTrigger>
                <TabsTrigger value="code" className="text-white">Código</TabsTrigger>
                <TabsTrigger value="preview" className="text-white">Preview</TabsTrigger>
                <TabsTrigger value="generator" className="text-white">Gerador</TabsTrigger>
              </TabsList>
              
              <TabsContent value="chat" className="mt-4">
                <Card className="bg-slate-800 border-purple-400">
                  <CardHeader>
                    <CardTitle className="text-white">Recursos</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-purple-200 text-sm space-y-2">
                      <p>• Reconhecimento de voz em português</p>
                      <p>• Geração de código completo</p>
                      <p>• Criação de websites responsivos</p>
                      <p>• Desenvolvimento de aplicações</p>
                      <p>• Design de interfaces modernas</p>
                      <p>• Integração com APIs</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="code" className="mt-4">
                <Card className="bg-slate-800 border-purple-400">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-white flex items-center">
                      <FileCode className="w-5 h-5 mr-2" />
                      Código Gerado
                    </CardTitle>
                    {generatedCode && (
                      <Button
                        onClick={downloadCode}
                        size="sm"
                        variant="outline"
                        className="text-white border-purple-400"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-96">
                      <pre className="text-sm text-purple-100 bg-slate-900 p-3 rounded overflow-x-auto">
                        {generatedCode || 'Nenhum código gerado ainda...'}
                      </pre>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="preview" className="mt-4">
                <CodePreview 
                  code={generatedCode} 
                  onDownload={downloadCode}
                />
              </TabsContent>
              
              <TabsContent value="generator" className="mt-4">
                <ProjectGenerator 
                  onGenerate={(prompt) => {
                    setInputText(prompt)
                    sendMessage()
                  }}
                  isLoading={isLoading}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-purple-300">
          <p className="flex items-center justify-center space-x-2">
            <Github className="w-4 h-4" />
            <span>Plataforma Manus - Desenvolvido com IA</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
