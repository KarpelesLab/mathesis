import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'optimization',
  title: t('Optimization', 'Optimisation', '最適化'),
  subtitle: t(
    'Build a region of possible recipes, slide a line across it, then prove the best score cannot be beaten.',
    'Dessinez les recettes possibles, faites glisser une droite puis prouvez que le meilleur score est imbattable.',
    '材料の制限を図にし、直線を滑らせ、最高得点を超えられないことを証明します。',
  ),
  lessons: [
    {
      id: 'constraints',
      title: t('What can we blend?', 'Quels mélanges sont possibles ?', 'どの組み合わせが可能？'),
      references: ['Solve'],
      expression: 'Solve[x+y==4 && x==2,{x,y}]',
      steps: [
        {
          heading: t('Two colors of paint', 'Deux couleurs de peinture', '二色の絵の具'),
          body: t(
            'We have two liters of gold paint and three of turquoise. Pour any amounts into a pot. Every possible mixture has an address. Go right by the liters of gold, then up by the liters of turquoise.',
            'On dispose de deux litres de peinture dorée et de trois de turquoise. Chaque mélange a une adresse. Vers la droite, les litres de doré. Vers le haut, les litres de turquoise.',
            '金色の絵の具が 2 L、青緑が 3 L あります。使う量を座標にします。金色の量だけ右へ、青緑の量だけ上へ進みます。',
          ),
        },
        {
          heading: t('The supply makes a box', 'Les réserves forment un rectangle', '在庫で長方形ができる'),
          body: t(
            'Each possible pair sits inside a rectangle. The right edge spends all the gold paint. The top edge spends all the turquoise. Fractions of a liter are allowed, so the entire interior counts.',
            'Les couples possibles remplissent un rectangle. Le bord droit utilise tout le doré et le bord supérieur tout le turquoise. Les fractions de litre sont permises, donc tout l’intérieur compte.',
            '組み合わせは長方形の中に収まります。右辺では金色を、上辺では青緑を全部使います。端数も使えるので内部の点もすべて候補です。',
          ),
          formula: '0\\le x\\le2,\\qquad0\\le y\\le3',
        },
        {
          heading: t('The pot cuts off a corner', 'Le pot coupe un coin', '容器の制限で角が切れる'),
          body: t(
            'Our pot holds four liters. Joining the mixtures that fill it exactly gives a diagonal line. The triangle beyond would spill. Everything left, including the boundary, is the feasible region.',
            'Le pot contient quatre litres. Les mélanges qui le remplissent exactement forment une diagonale. Le triangle au-delà déborde. Le reste, bords compris, constitue la région réalisable.',
            '容器は 4 L まで。満杯になる点を結ぶと斜めの線になります。それを超える三角形の部分はあふれます。境界を含めて残った部分が実行可能領域です。',
          ),
          formula: 'x+y\\le4',
        },
      ],
    },
    {
      id: 'simplex',
      title: t('Slide a line to the best mix', 'Faire glisser une droite', '直線で最適な配分を探す'),
      references: ['SimplexMaximize'],
      expression: 'SimplexMaximize[{3,2},{{1,1},{1,0},{0,1}},{4,2,3}]',
      steps: [
        {
          heading: t('Set a score', 'Fixer un score', '点数を決める'),
          body: t(
            'Each liter of gold earns three points, each liter of turquoise two. Two liters of gold alone tie with three liters of turquoise alone. Every point on the line between those mixtures also scores six.',
            'Un litre de doré rapporte trois points et un litre de turquoise deux. Deux litres de doré valent trois litres de turquoise. Tous les mélanges sur le segment qui les relie valent aussi six points.',
            '金色 1 L で 3 点、青緑 1 L で 2 点です。金色だけ 2 L と青緑だけ 3 L は同点。二点を結ぶ線分の上ではどこでも 6 点です。',
          ),
          formula: '3x+2y=6',
        },
        {
          heading: t('Move parallel to improve', 'Avancer en parallèle', '平行に動かす'),
          body: t(
            'Raise the target from six to nine. The line keeps its tilt. Its highlighted segment shows every way to earn nine points without breaking a constraint. Higher scores push the line farther from the origin.',
            'Montons de six à neuf. La pente ne change pas. Le segment éclairé rassemble toutes les recettes à neuf points qui respectent les contraintes. Plus le score monte, plus la droite s’éloigne de l’origine.',
            '目標を 6 点から 9 点へ上げます。傾きは同じ。光る線分は制約を守って 9 点になる配分すべてです。点数が上がるほど直線は原点から遠ざかります。',
          ),
          formula: '3x+2y=9',
        },
        {
          heading: t('The last point of contact', 'Le dernier contact', '最後に触れる点'),
          body: t(
            'At ten points the segment shrinks to a corner. Two liters of each fill the pot and use all the gold. Any higher line misses the region. This picture is a linear program.',
            'À dix points, le segment se réduit à un sommet. Deux litres de chaque remplissent le pot et épuisent le doré. Toute droite plus haute manque la région. C’est un programme linéaire.',
            '10 点で線分は頂点一つに縮みます。どちらも 2 L ずつで満杯になり、金色は全部使います。これより高い直線は領域を外れます。これが線形計画問題です。',
          ),
          formula: '3\\cdot2+2\\cdot2=10',
        },
      ],
    },
    {
      id: 'duality',
      title: t('A proof from the other side', 'Une preuve par les limites', '反対側からの証明'),
      references: ['Maximize'],
      expression: 'Maximize[3*x+2*y,x+y<=4 && x<=2 && y<=3 && x>=0 && y>=0,{x,y},Reals]',
      steps: [
        {
          heading: t('Give every liter two points', 'Deux points par litre', 'どの色にも 2 点'),
          body: t(
            'Can we rule out a better recipe without checking every mixture? First count two points for each liter of either color. Since the pot holds four liters, this part of the score cannot exceed eight.',
            'Peut-on exclure une meilleure recette sans les essayer toutes ? Comptons deux points par litre, quelle que soit la couleur. Le pot de quatre litres limite cette partie du score à huit.',
            '全部を試さずに、もっと良い配分がないと言えるでしょうか。まず色にかかわらず 1 L を 2 点と数えます。容器は 4 L なのでこの分は最大 8 点です。',
          ),
          formula: '2(x+y)\\le8',
        },
        {
          heading: t('Add the gold bonus', 'Ajouter la prime du doré', '金色のボーナスを足す'),
          body: t(
            'Gold gets one extra point per liter. The supply caps that bonus at two. Adding the two limits gives ten. This is a dual bound, a ceiling built directly from the constraints.',
            'Chaque litre de doré mérite un point en plus. Les réserves limitent cette prime à deux. La somme des deux plafonds donne dix. Cette borne duale se construit directement avec les contraintes.',
            '金色は 1 L につきさらに 1 点。在庫からボーナスは最大 2 点。二つの上限を足すと 10 点。これが制約から直接作った双対の上界です。',
          ),
          formula: '3x+2y=2(x+y)+x\\le10',
        },
        {
          heading: t('When the bounds meet', 'Quand les bornes se rejoignent', '上下の限界が一致する'),
          body: t(
            'A real mixture earns ten, and the bound forbids more. Together they prove optimality. The spare turquoise never entered the proof. Increasing its supply alone cannot improve the score.',
            'Un mélange atteint dix et la borne interdit davantage. L’optimalité est prouvée. La réserve de turquoise n’intervient pas dans la preuve. En ajouter ne peut donc améliorer le résultat.',
            '実際に 10 点になる配分があり、上限も 10 点。これで最適性が証明されました。余った青緑は証明に使っていないので、それだけ増やしても得点は上がりません。',
          ),
          formula: '10\\le\\max(3x+2y)\\le10',
        },
      ],
    },
  ],
} satisfies Course
