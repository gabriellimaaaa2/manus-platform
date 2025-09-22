import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Globe, 
  Smartphone, 
  ShoppingCart, 
  Briefcase, 
  Heart,
  Gamepad2,
  BookOpen,
  Camera,
  Music,
  Utensils,
  Car,
  Plane,
  Home,
  Sparkles,
  Wand2
} from 'lucide-react'

const ProjectGenerator = ({ onGenerate, isLoading }) => {
  const [projectType, setProjectType] = useState('website')
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [customFeatures, setCustomFeatures] = useState('')

  const projectTypes = [
    { id: 'website', name: 'Website Institucional', icon: Globe },
    { id: 'landing', name: 'Landing Page', icon: Sparkles },
    { id: 'ecommerce', name: 'E-commerce', icon: ShoppingCart },
    { id: 'portfolio', name: 'Portfólio', icon: Briefcase },
    { id: 'blog', name: 'Blog', icon: BookOpen },
    { id: 'app', name: 'Web App', icon: Smartphone },
    { id: 'game', name: 'Jogo Web', icon: Gamepad2 },
    { id: 'dashboard', name: 'Dashboard', icon: Home }
  ]

  const templates = {
    website: [
      { id: 'corporate', name: 'Corporativo', description: 'Site empresarial profissional' },
      { id: 'creative', name: 'Criativo', description: 'Design moderno e inovador' },
      { id: 'minimal', name: 'Minimalista', description: 'Clean e elegante' },
      { id: 'tech', name: 'Tecnologia', description: 'Para empresas de tech' }
    ],
    landing: [
      { id: 'saas', name: 'SaaS', description: 'Para produtos de software' },
      { id: 'product', name: 'Produto', description: 'Lançamento de produto' },
      { id: 'service', name: 'Serviço', description: 'Prestação de serviços' },
      { id: 'event', name: 'Evento', description: 'Divulgação de eventos' }
    ],
    ecommerce: [
      { id: 'fashion', name: 'Moda', description: 'Loja de roupas e acessórios', icon: Heart },
      { id: 'electronics', name: 'Eletrônicos', description: 'Gadgets e tecnologia' },
      { id: 'food', name: 'Alimentação', description: 'Restaurantes e delivery', icon: Utensils },
      { id: 'books', name: 'Livros', description: 'Livraria online', icon: BookOpen }
    ],
    portfolio: [
      { id: 'designer', name: 'Designer', description: 'Para designers gráficos' },
      { id: 'photographer', name: 'Fotógrafo', description: 'Portfólio de fotos', icon: Camera },
      { id: 'developer', name: 'Desenvolvedor', description: 'Para programadores' },
      { id: 'artist', name: 'Artista', description: 'Trabalhos artísticos' }
    ],
    blog: [
      { id: 'personal', name: 'Pessoal', description: 'Blog pessoal' },
      { id: 'tech', name: 'Tecnologia', description: 'Conteúdo técnico' },
      { id: 'lifestyle', name: 'Lifestyle', description: 'Estilo de vida' },
      { id: 'business', name: 'Negócios', description: 'Conteúdo empresarial' }
    ],
    app: [
      { id: 'productivity', name: 'Produtividade', description: 'Ferramentas de trabalho' },
      { id: 'social', name: 'Social', description: 'Rede social' },
      { id: 'finance', name: 'Financeiro', description: 'Controle financeiro' },
      { id: 'health', name: 'Saúde', description: 'Aplicativo de saúde' }
    ],
    game: [
      { id: 'puzzle', name: 'Puzzle', description: 'Jogos de quebra-cabeça' },
      { id: 'arcade', name: 'Arcade', description: 'Jogos clássicos' },
      { id: 'strategy', name: 'Estratégia', description: 'Jogos de estratégia' },
      { id: 'casual', name: 'Casual', description: 'Jogos casuais' }
    ],
    dashboard: [
      { id: 'analytics', name: 'Analytics', description: 'Dashboard de métricas' },
      { id: 'admin', name: 'Admin', description: 'Painel administrativo' },
      { id: 'crm', name: 'CRM', description: 'Gestão de clientes' },
      { id: 'finance', name: 'Financeiro', description: 'Controle financeiro' }
    ]
  }

  const generateProject = () => {
    const selectedProjectType = projectTypes.find(p => p.id === projectType)
    const selectedTemplateData = templates[projectType]?.find(t => t.id === selectedTemplate)
    
    const prompt = `
Crie um ${selectedProjectType?.name || 'projeto web'} completo e moderno com as seguintes especificações:

**Nome do Projeto:** ${projectName || 'Projeto Web'}
**Tipo:** ${selectedProjectType?.name}
**Template:** ${selectedTemplateData?.name || 'Padrão'} - ${selectedTemplateData?.description || ''}

**Descrição:** ${projectDescription || 'Projeto web moderno e responsivo'}

**Funcionalidades Específicas:** ${customFeatures || 'Funcionalidades padrão do tipo de projeto'}

**Requisitos Técnicos:**
- HTML5 semântico e acessível
- CSS3 moderno com Flexbox/Grid
- JavaScript ES6+ para interatividade
- Design responsivo (mobile-first)
- Animações suaves e micro-interações
- Otimização para performance
- SEO-friendly
- Cores modernas e tipografia elegante

**Estrutura:**
- Código HTML completo e bem estruturado
- Estilos CSS organizados e comentados  
- JavaScript funcional para interatividade
- Componentes reutilizáveis
- Layout responsivo para todos os dispositivos

Por favor, gere um código completo, funcional e pronto para uso, com comentários explicativos e boas práticas de desenvolvimento web.
    `.trim()

    onGenerate(prompt)
  }

  return (
    <div className="space-y-6">
      <Card className="bg-slate-800 border-purple-400">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Wand2 className="w-5 h-5 mr-2" />
            Gerador de Projetos Web
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Project Type Selection */}
          <div>
            <Label className="text-purple-200 text-sm font-medium">Tipo de Projeto</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
              {projectTypes.map((type) => {
                const Icon = type.icon
                return (
                  <Button
                    key={type.id}
                    onClick={() => {
                      setProjectType(type.id)
                      setSelectedTemplate('')
                    }}
                    variant={projectType === type.id ? 'default' : 'outline'}
                    className={`h-auto p-3 flex-col space-y-1 ${
                      projectType === type.id 
                        ? 'bg-purple-600 text-white' 
                        : 'text-white border-purple-400 hover:bg-purple-800'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{type.name}</span>
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Project Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-purple-200 text-sm font-medium">Nome do Projeto</Label>
              <Input
                placeholder="Ex: Minha Empresa"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="mt-1 bg-slate-700 border-purple-400 text-white"
              />
            </div>
            <div>
              <Label className="text-purple-200 text-sm font-medium">Template</Label>
              <select
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
                className="w-full mt-1 p-2 bg-slate-700 border border-purple-400 rounded-md text-white"
              >
                <option value="">Selecione um template</option>
                {templates[projectType]?.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.name} - {template.description}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <Label className="text-purple-200 text-sm font-medium">Descrição do Projeto</Label>
            <Textarea
              placeholder="Descreva o objetivo e características do seu projeto..."
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
              className="mt-1 bg-slate-700 border-purple-400 text-white"
              rows={3}
            />
          </div>

          <div>
            <Label className="text-purple-200 text-sm font-medium">Funcionalidades Específicas</Label>
            <Textarea
              placeholder="Ex: formulário de contato, galeria de imagens, integração com redes sociais..."
              value={customFeatures}
              onChange={(e) => setCustomFeatures(e.target.value)}
              className="mt-1 bg-slate-700 border-purple-400 text-white"
              rows={2}
            />
          </div>

          <Button
            onClick={generateProject}
            disabled={isLoading || !projectType}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Gerando Projeto...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4" />
                <span>Gerar Projeto Completo</span>
              </div>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Quick Templates */}
      <Card className="bg-slate-800 border-purple-400">
        <CardHeader>
          <CardTitle className="text-white text-sm">Templates Rápidos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button
              onClick={() => {
                setProjectType('landing')
                setSelectedTemplate('saas')
                setProjectName('SaaS Landing')
                setProjectDescription('Landing page moderna para produto SaaS')
                setCustomFeatures('Hero section, pricing, testimonials, CTA')
              }}
              variant="outline"
              className="text-left p-3 h-auto text-white border-purple-400 hover:bg-purple-800"
            >
              <div>
                <div className="font-medium">SaaS Landing Page</div>
                <div className="text-xs text-purple-300">Hero + Pricing + Testimonials</div>
              </div>
            </Button>
            
            <Button
              onClick={() => {
                setProjectType('portfolio')
                setSelectedTemplate('designer')
                setProjectName('Portfólio Criativo')
                setProjectDescription('Portfólio moderno para designer')
                setCustomFeatures('Galeria de projetos, sobre, contato, animações')
              }}
              variant="outline"
              className="text-left p-3 h-auto text-white border-purple-400 hover:bg-purple-800"
            >
              <div>
                <div className="font-medium">Portfólio Designer</div>
                <div className="text-xs text-purple-300">Galeria + Sobre + Contato</div>
              </div>
            </Button>

            <Button
              onClick={() => {
                setProjectType('ecommerce')
                setSelectedTemplate('fashion')
                setProjectName('Loja de Moda')
                setProjectDescription('E-commerce moderno para moda')
                setCustomFeatures('Catálogo de produtos, carrinho, checkout, filtros')
              }}
              variant="outline"
              className="text-left p-3 h-auto text-white border-purple-400 hover:bg-purple-800"
            >
              <div>
                <div className="font-medium">E-commerce Moda</div>
                <div className="text-xs text-purple-300">Produtos + Carrinho + Checkout</div>
              </div>
            </Button>

            <Button
              onClick={() => {
                setProjectType('dashboard')
                setSelectedTemplate('analytics')
                setProjectName('Dashboard Analytics')
                setProjectDescription('Dashboard de métricas e analytics')
                setCustomFeatures('Gráficos, métricas, tabelas, filtros')
              }}
              variant="outline"
              className="text-left p-3 h-auto text-white border-purple-400 hover:bg-purple-800"
            >
              <div>
                <div className="font-medium">Dashboard Analytics</div>
                <div className="text-xs text-purple-300">Gráficos + Métricas + Tabelas</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ProjectGenerator
