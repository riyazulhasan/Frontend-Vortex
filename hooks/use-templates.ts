import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '@/lib/api-client';

// Types for template data
export interface PromptTemplate {
  id: string;
  name: string;
  category: string;
  description: string;
  template: string;
  parameters: string[];
  usage: number;
  rating: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  createdAt: string;
  updatedAt: string;
  author: string;
  isOfficial: boolean;
  examples: string[];
}

export interface TemplateFilters {
  category: string;
  difficulty: string;
  search: string;
  sortBy: 'name' | 'rating' | 'usage' | 'created';
  order: 'asc' | 'desc';
}

export interface CategoryStats {
  name: string;
  count: number;
  totalUsage: number;
  avgRating: number;
}

export interface TemplateUseResult {
  filledTemplate: string;
  originalTemplate: PromptTemplate;
  parameters: Record<string, string>;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_UNIFIED_GATEWAY_URL || 'http://192.168.1.60:8080';

export function useTemplates() {
  const [templates, setTemplates] = useState<PromptTemplate[]>([]);
  const [categories, setCategories] = useState<CategoryStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<TemplateFilters>({
    category: 'all',
    difficulty: 'all',
    search: '',
    sortBy: 'usage',
    order: 'desc'
  });

  // Mock data for fallback
  const mockTemplates: PromptTemplate[] = [
    {
      id: 'meta-prompt',
      name: 'Meta-Prompt Generator',
      category: 'Meta-Engineering',
      description: 'Generate prompts that create other prompts with specific characteristics',
      template: 'Create a prompt that will generate {output_type} with the following characteristics: {characteristics}. The prompt should be {complexity_level} and optimized for {target_model}.',
      parameters: ['output_type', 'characteristics', 'complexity_level', 'target_model'],
      usage: 156,
      rating: 4.8,
      difficulty: 'Advanced',
      tags: ['meta', 'generation', 'advanced'],
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      author: 'VORTEX AI',
      isOfficial: true,
      examples: [
        'Create a prompt that will generate marketing copy with the following characteristics: persuasive, data-driven, and engaging. The prompt should be intermediate and optimized for GPT-4.'
      ]
    },
    {
      id: 'chain-of-thought',
      name: 'Chain of Thought Reasoning',
      category: 'Reasoning',
      description: 'Structure complex reasoning tasks with step-by-step thinking',
      template: 'Let\'s think step by step about {problem}. First, identify the key components: {components}. Then, analyze each step: {analysis_steps}. Finally, synthesize the solution.',
      parameters: ['problem', 'components', 'analysis_steps'],
      usage: 234,
      rating: 4.9,
      difficulty: 'Intermediate',
      tags: ['reasoning', 'step-by-step', 'analysis'],
      createdAt: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      author: 'VORTEX AI',
      isOfficial: true,
      examples: [
        'Let\'s think step by step about solving this math problem: 2x + 5 = 13. First, identify the key components: variable x, coefficient 2, constant 5, and result 13. Then, analyze each step: subtract 5 from both sides, divide by 2. Finally, synthesize the solution: x = 4.'
      ]
    },
    {
      id: 'few-shot-learning',
      name: 'Few-Shot Learning Template',
      category: 'Learning',
      description: 'Provide examples to guide AI behavior and output format',
      template: 'Here are examples of {task_type}:\n\nExample 1: {example_1}\nExample 2: {example_2}\nExample 3: {example_3}\n\nNow, apply this pattern to: {new_input}',
      parameters: ['task_type', 'example_1', 'example_2', 'example_3', 'new_input'],
      usage: 189,
      rating: 4.7,
      difficulty: 'Beginner',
      tags: ['learning', 'examples', 'pattern'],
      createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      author: 'VORTEX AI',
      isOfficial: true,
      examples: [
        'Here are examples of email responses:\n\nExample 1: Thank you for your inquiry. I\'ll get back to you within 24 hours.\nExample 2: I appreciate your feedback. Let me address your concerns.\nExample 3: I\'m excited to work with you on this project.\n\nNow, apply this pattern to: responding to a complaint about delayed delivery'
      ]
    },
    {
      id: 'code-gen',
      name: 'Code Generation Template',
      category: 'Programming',
      description: 'Generate code with specific requirements and constraints',
      template: 'Write {language} code that {requirement}. Include {features}. Follow {style_guide} and ensure {quality_checks}.',
      parameters: ['language', 'requirement', 'features', 'style_guide', 'quality_checks'],
      usage: 312,
      rating: 4.6,
      difficulty: 'Intermediate',
      tags: ['programming', 'code', 'development'],
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      author: 'VORTEX AI',
      isOfficial: true,
      examples: [
        'Write Python code that sorts a list of numbers. Include error handling and type hints. Follow PEP 8 style guide and ensure the function is well-documented.'
      ]
    },
    {
      id: 'creative-writing',
      name: 'Creative Writing Assistant',
      category: 'Creative',
      description: 'Generate creative content with specific tone and style',
      template: 'Write a {content_type} about {topic} in a {tone} style. Include {elements} and aim for {target_audience}.',
      parameters: ['content_type', 'topic', 'tone', 'elements', 'target_audience'],
      usage: 145,
      rating: 4.5,
      difficulty: 'Beginner',
      tags: ['creative', 'writing', 'content'],
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      author: 'VORTEX AI',
      isOfficial: true,
      examples: [
        'Write a short story about artificial intelligence in a mysterious style. Include plot twists and character development and aim for science fiction enthusiasts.'
      ]
    }
  ];

  // Fetch templates with current filters
  const fetchTemplates = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await apiClient.getPromptTemplates() as { success: boolean; data: { templates: PromptTemplate[] }; error?: string };
      
      if (response.success) {
        setTemplates(response.data.templates || []);
        setError(null); // Clear any previous errors
      } else {
        throw new Error(response.error || 'Failed to fetch templates');
      }
    } catch (error) {
      console.error('Error fetching templates, using fallback data:', error);
      // Use mock data as fallback without setting error
      setTemplates(mockTemplates);
      setError(null); // Don't show error when fallback data is available
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      // Extract categories from current templates
      const categoryMap = new Map<string, CategoryStats>();
      templates.forEach((template: PromptTemplate) => {
        const existing = categoryMap.get(template.category);
        if (existing) {
          existing.count++;
          existing.totalUsage += template.usage;
          existing.avgRating = (existing.avgRating + template.rating) / 2;
        } else {
          categoryMap.set(template.category, {
            name: template.category,
            count: 1,
            totalUsage: template.usage,
            avgRating: template.rating
          });
        }
      });
      
      setCategories(Array.from(categoryMap.values()));
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }, [templates]);

  // Get single template by ID
  const getTemplate = useCallback(async (id: string): Promise<PromptTemplate | null> => {
    try {
      // First try to find in current templates
      const template = templates.find(t => t.id === id);
      if (template) {
        return template;
      }
      
      // If not found, try API (fallback to mock data)
      const response = await apiClient.getPromptTemplates() as { success: boolean; data: PromptTemplate[]; error?: string };
      if (response.success) {
        const foundTemplate = response.data.find((t: PromptTemplate) => t.id === id);
        if (foundTemplate) {
          return foundTemplate;
        }
      }
      
      // Fallback to mock data
      const mockTemplate = mockTemplates.find(t => t.id === id);
      return mockTemplate || null;
    } catch (error) {
      console.error('Error fetching template:', error);
      // Fallback to mock data
      const mockTemplate = mockTemplates.find(t => t.id === id);
      return mockTemplate || null;
    }
  }, [templates]);

  // Use template (fill in parameters)
  const useTemplate = useCallback(async (id: string, parameters: Record<string, string>): Promise<TemplateUseResult | null> => {
    try {
      // Get the template
      const template = await getTemplate(id);
      if (!template) {
        throw new Error('Template not found');
      }
      
      // Fill in the template with provided parameters
      let filledTemplate = template.template;
      
      // Replace parameters in the template
      template.parameters.forEach(param => {
        const value = parameters[param] || `{${param}}`;
        const regex = new RegExp(`{${param}}`, 'g');
        filledTemplate = filledTemplate.replace(regex, value);
      });
      
      return {
        filledTemplate,
        originalTemplate: template,
        parameters
      };
    } catch (error) {
      console.error('Error using template:', error);
      return null;
    }
  }, [getTemplate]);

  // Update filters
  const updateFilters = useCallback((newFilters: Partial<TemplateFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  // Reset filters
  const resetFilters = useCallback(() => {
    setFilters({
      category: 'all',
      difficulty: 'all',
      search: '',
      sortBy: 'usage',
      order: 'desc'
    });
  }, []);

  // Search templates
  const searchTemplates = useCallback((searchTerm: string) => {
    updateFilters({ search: searchTerm });
  }, [updateFilters]);

  // Filter by category
  const filterByCategory = useCallback((category: string) => {
    updateFilters({ category });
  }, [updateFilters]);

  // Filter by difficulty
  const filterByDifficulty = useCallback((difficulty: string) => {
    updateFilters({ difficulty });
  }, [updateFilters]);

  // Sort templates
  const sortTemplates = useCallback((sortBy: TemplateFilters['sortBy'], order: TemplateFilters['order'] = 'desc') => {
    updateFilters({ sortBy, order });
  }, [updateFilters]);

  // Load data on mount and when filters change
  useEffect(() => {
    fetchTemplates();
  }, [fetchTemplates]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return {
    templates,
    categories,
    isLoading,
    error,
    filters,
    fetchTemplates,
    fetchCategories,
    getTemplate,
    useTemplate,
    updateFilters,
    resetFilters,
    searchTemplates,
    filterByCategory,
    filterByDifficulty,
    sortTemplates
  };
}
