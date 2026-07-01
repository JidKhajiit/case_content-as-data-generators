import type { CompositionData } from '../types';

export const creamComposition: CompositionData = {
  productType: 'cream',
  title: 'Состав крема',
  components: [
    {
      title: 'Ниацинамид',
      description: 'Активирует синтез церамидов',
      effects: ['Восстанавливает липидный баланс', 'Улучшает микроциркуляцию'],
      backgroundColor: '#DEFFFC',
      markerColor: '#9DFFF6',
      size: 'm',
    },
    {
      title: 'Церамид',
      description: 'Физиологический липид',
      effects: ['Формирует защитный слой кожи'],
      backgroundColor: '#FBF5F6',
      markerColor: '#FFD7DD',
      size: 'm',
    },
    {
      title: 'Глицерол',
      description: 'Естественный увлажнитель',
      effects: ['Интенсивное увлажнение', 'Восстановление барьера'],
      backgroundColor: '#FFF5E3',
      markerColor: '#FFE7B9',
      size: 'm',
    },
  ],
  inciComposition: 'Aqua, Glycerin, Niacinamide, Ceramide NP, …',
};

export const lotionComposition: CompositionData = {
  productType: 'lotion',
  title: 'Состав лосьона',
  components: [
    {
      title: 'Пантенол',
      description: 'Провитамин B5',
      effects: ['Успокаивает кожу', 'Стимулирует регенерацию'],
      backgroundColor: '#E8F4FF',
      markerColor: '#A8D4FF',
      size: 'm',
    },
    {
      title: 'Аллантоин',
      description: 'Природный компонент',
      effects: ['Смягчение', 'Защита от раздражения'],
      backgroundColor: '#F0FFF0',
      markerColor: '#B8E6B8',
      size: 'm',
    },
  ],
  inciComposition: 'Aqua, Panthenol, Allantoin, …',
};
