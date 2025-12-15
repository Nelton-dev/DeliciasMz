import { Recipe } from './types';

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: '1',
    title: 'Matapa com Caranguejo',
    description: 'O prato mais emblemático de Moçambique. Folhas de mandioca piladas, amendoim e leite de coco.',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=1000&auto=format&fit=crop',
    author: {
      id: 'u1',
      name: 'Maria Sitoe',
      avatar: 'https://picsum.photos/100/100'
    },
    likes: 124,
    category: 'Pratos Principais',
    prepTime: '2h',
    servings: 6,
    ingredients: [
      '1kg de folha de mandioca pilada',
      '500g de amendoim pilado',
      '2 cocos ralados (leite)',
      '1kg de caranguejo limpo',
      'Alho e sal a gosto'
    ],
    instructions: [
      'Coloque a folha de mandioca numa panela com água e deixe ferver até perder o amargo.',
      'Adicione o alho pisado e deixe cozer mais um pouco.',
      'Junte o caranguejo e deixe cozinhar.',
      'Adicione o leite de amendoim (primeira espremida) e deixe ferver.',
      'Por fim, adicione o leite de coco espesso e deixe apurar até ficar cremoso.',
      'Sirva com xima branca.'
    ],
    comments: [
      { id: 'c1', userId: 'u2', userName: 'João', text: 'Delicioso! Minha avó fazia assim.', createdAt: '2023-10-10' }
    ]
  },
  {
    id: '2',
    title: 'Frango à Zambeziana',
    description: 'Frango grelhado marinado em leite de coco e especiarias.',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=1000&auto=format&fit=crop',
    author: {
      id: 'u3',
      name: 'Chef Carlos',
      avatar: 'https://picsum.photos/101/101'
    },
    likes: 89,
    category: 'Pratos Principais',
    prepTime: '1h 30m',
    servings: 4,
    ingredients: [
      '1 Frango inteiro',
      '2 Cocos (leite)',
      'Alho',
      'Piri-piri sacana',
      'Sal e Limão'
    ],
    instructions: [
      'Tempere o frango com alho, sal, limão e piri-piri. Deixe marinar por 2 horas.',
      'Grelhe o frango no carvão até ficar quase pronto.',
      'Enquanto grelha, vá pincelando com o leite de coco grosso.',
      'Sirva com batata frita ou arroz de coco.'
    ],
    comments: []
  },
  {
    id: '3',
    title: 'Badjias (Pastéis de Feijão Nhemba)',
    description: 'Petisco popular feito de feijão frade moído.',
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868c6b1e1?q=80&w=1000&auto=format&fit=crop',
    author: {
      id: 'u4',
      name: 'Tia Ana',
      avatar: 'https://picsum.photos/102/102'
    },
    likes: 210,
    category: 'Petiscos',
    prepTime: '40 min',
    servings: 10,
    ingredients: [
      '500g de feijão nhemba',
      'Óleo para fritar',
      'Sal',
      'Fermento em pó'
    ],
    instructions: [
      'Deixe o feijão de molho e retire a casca.',
      'Moa o feijão até virar uma massa.',
      'Tempere com sal.',
      'Frite as colheradas em óleo bem quente até dourarem.'
    ],
    comments: []
  }
];