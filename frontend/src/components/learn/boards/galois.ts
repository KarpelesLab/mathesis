import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'galois',
  title: t('A world with four numbers', 'Un monde à quatre nombres', '数が四つの世界'),
  subtitle: t(
    'Build a new number from two switches and see why squaring it swaps a pair of lights.',
    'Inventez un nombre avec deux interrupteurs et voyez pourquoi le carré échange deux lumières.',
    '二つのスイッチから数を作り、二乗で明かりが入れ替わる理由を探ります。',
  ),
  lessons: [
    {
      id: 'switches',
      title: t('What if one plus one is zero?', 'Et si un plus un faisait zéro ?', '1 足す 1 が 0 なら？'),
      references: ['Mod', 'GFAdd'],
      expression: '{Mod[1+1,2],GFAdd[2,{1,1,1},{1,0},{1,0}]}',
      steps: [
        {
          heading: t('A switch remembers parity', 'Un interrupteur retient la parité', '偶奇を覚えるスイッチ'),
          body: t(
            'Start in the dark. Each press changes the light. After any even number of presses it is dark again. We can add counts by keeping just the last state.',
            'Au départ la lampe est éteinte. Chaque pression change son état. Un nombre pair de pressions l’éteint à nouveau. Pour additionner les comptes, seul l’état final importe.',
            '消えた明かりは、押すたびに切り替わり、偶数回で元に戻ります。回数を足すには、最後の状態だけ覚えれば十分です。',
          ),
          formula: '1+1\\equiv 0\\pmod 2',
          animated: true,
        },
        {
          heading: t('A second switch', 'Un deuxième interrupteur', 'もう一つ増やす'),
          body: t(
            'Call the amber switch 1 and the blue switch α. Both can be on, either can be on alone, or neither. Name these four states by what is lit.',
            'Nommons 1 la lampe dorée et α la bleue. On peut allumer les deux, une seule ou aucune. Nommons les quatre états selon les lampes allumées.',
            '金色の明かりを 1、青を α とします。両方、一方ずつ、どちらもなし。点灯しているものに応じて四つの状態に名前を付けます。',
          ),
          formula: '0,\\quad 1,\\quad \\alpha,\\quad 1+\\alpha',
        },
        {
          heading: t('Add by toggling', 'Additionner en basculant', '足すと切り替わる'),
          body: t(
            'From α, add 1 to light both. Add 1 again and only blue remains. Adding the same number twice cancels both switches independently.',
            'À partir de α, ajoutez 1 pour tout allumer. Ajoutez encore 1 et seul le bleu reste. Ajouter deux fois le même nombre annule chaque changement.',
            'α に 1 を足すと両方が点灯し、もう一度足すと青だけに戻ります。同じ数を二度足すと、それぞれのスイッチが元に戻ります。',
          ),
          formula: '(\\alpha+1)+1=\\alpha',
        },
      ],
    },
    {
      id: 'product',
      title: t('Invent a multiplication', 'Inventer un produit', '掛け算を作ろう'),
      references: ['GFModulus', 'GFReduce', 'GFMultiply'],
      expression: '{GFModulus[2,2],GFReduce[2,{1,1,1},{0,0,1}],GFMultiply[2,{1,1,1},{0,1},{1,1}]}',
      steps: [
        {
          heading: t('One missing rule', 'Une règle à trouver', '足りない規則'),
          body: t(
            'Zero times anything is zero. One leaves its partner unchanged. Expand products of sums as usual. Only the product of blue with itself needs a new rule.',
            'Zéro annule tout produit et un conserve son partenaire. Développons les sommes comme d’habitude. Seul le carré du bleu demande une nouvelle règle.',
            '0 を掛けると 0、1 は相手を変えません。和の積はいつものように展開できます。青と青の積だけ、新しい規則が必要です。',
          ),
          formula: '\\alpha\\cdot\\alpha=\\;?',
        },
        {
          heading: t('Keep the four states distinct', 'Préserver les quatre états', '四つの状態を保つ'),
          body: t(
            'Set α² equal to both lights. Equivalently α solves x² + x + 1 = 0. Plugging in either 0 or 1 gives 1, so the old two numbers could never play this role.',
            'Posons que le carré allume les deux lampes. Alors α vérifie x² + x + 1 = 0. En remplaçant x par 0 ou 1 on trouve toujours 1. Il fallait bien un nouveau nombre.',
            'α² は両方点灯と決めます。つまり α は x² + x + 1 = 0 の解。0 と 1 を代入するとどちらも 1 なので、新しい数が必要です。',
          ),
          formula: '\\alpha^2=1+\\alpha',
        },
        {
          heading: t('A triangle of products', 'Le triangle des produits', '積の三角形'),
          body: t(
            'Multiply both lights by blue. The blue terms cancel and amber remains. Repeated multiplication by α now cycles through all three nonzero states.',
            'Multipliez les deux lampes par le bleu. Les termes bleus s’annulent, il reste le doré. Multiplier par α parcourt les trois états non nuls.',
            '両方点灯に青を掛けると、青が打ち消し合い金色が残ります。α を繰り返し掛けると、0 以外の三つの状態を巡ります。',
          ),
          formula: '\\alpha(1+\\alpha)=\\alpha+1+\\alpha=1',
          animated: true,
        },
      ],
    },
    {
      id: 'frobenius',
      title: t('Why squaring is a mirror', 'Le carré comme miroir', '二乗が鏡になる理由'),
      references: ['GFInverse', 'GFFrobenius'],
      expression: '{GFInverse[2,{1,1,1},{0,1}],GFFrobenius[2,{1,1,1},{1,1}]}',
      steps: [
        {
          heading: t('Undo a multiplication', 'Annuler un produit', '掛け算を戻す'),
          body: t(
            'Walking backward one edge is the same as walking forward two. Each nonzero number has a partner whose product is 1. That makes division possible, so this arithmetic forms a field.',
            'Un pas en arrière équivaut à deux en avant. Chaque nombre non nul a un partenaire qui donne 1 par multiplication. La division est donc possible et on obtient un corps.',
            '一歩戻るのは二歩進むのと同じ。0 でないどの数にも、掛けて 1 になる相手があります。割り算ができるこの仕組みを体と呼びます。',
          ),
          formula: '\\alpha^{-1}=1+\\alpha',
        },
        {
          heading: t('The cross term disappears', 'Le terme croisé disparaît', '交差項が消える'),
          body: t(
            'Square a sum. Its middle term occurs twice, so it vanishes. Squaring therefore preserves addition as well as multiplication. This is the Frobenius map in characteristic two.',
            'Dans le carré d’une somme, le terme du milieu apparaît deux fois et disparaît. Le carré préserve ainsi la somme et le produit. C’est le morphisme de Frobenius en caractéristique deux.',
            '和を二乗すると真ん中の項が二つ出て消えます。二乗は足し算も掛け算も保ちます。これが標数 2 のフロベニウス写像です。',
          ),
          formula: '(1+\\alpha)^2=1+2\\alpha+\\alpha^2=\\alpha',
        },
        {
          heading: t('Reflect twice', 'Deux reflets successifs', '二度映すと'),
          body: t(
            'Zero and one stay put. The other two vertices exchange places. Apply this symmetry twice and every number returns, so the fourth power of any element equals itself.',
            'Zéro et un restent fixes. Les deux autres sommets s’échangent. Deux applications ramènent tout à sa place, donc la puissance quatre de chaque élément est lui-même.',
            '0 と 1 は動かず、残りの二頂点が入れ替わります。二度この対称移動を行うと全て元に戻るので、どの元も四乗すると自分自身です。',
          ),
          formula: 'x^4=x\\quad(x\\in\\mathbb F_4)',
          animated: true,
        },
      ],
    },
  ],
} satisfies Course
