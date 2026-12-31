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
          note: t(
            'Zero means off, one means on. The notation mod 2 keeps the leftover after grouping presses in pairs. Two presses leave zero over.',
            'Zéro signifie éteint et un signifie allumé. La notation mod 2 garde le reste après avoir regroupé les pressions par paires. Deux pressions ne laissent aucun reste.',
            '0 は消灯、1 は点灯です。mod 2 は押した回数を 2 回ずつ組にした余りを表します。2 回なら余りは 0 です。',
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
            'We add by toggling the amber light 1 and the blue light α. How could we multiply the same four states? Keep the usual rules for zero and one, and multiply out sums. For example α(1 + α) becomes α + α². Just one product is still missing.',
            'On additionne en basculant les lampes ambre 1 et bleue α. Comment multiplier les quatre états ? Gardons les règles habituelles pour zéro et un et développons les sommes. Par exemple α(1 + α) donne α + α². Il manque un seul produit.',
            '黄の 1 と青の α を切り替えて足し算をしました。この 4 状態で掛け算も作れるでしょうか。0 と 1 は普通どおりに扱い、和は展開します。たとえば α(1 + α) は α + α²。まだ決めていない積は一つだけです。',
          ),
          formula: '\\alpha\\cdot\\alpha=\\;?',
        },
        {
          heading: t('Keep the four states distinct', 'Préserver les quatre états', '四つの状態を保つ'),
          body: t(
            'We want to undo multiplication by blue. It already sends 0 to 0 and 1 to α. If α² were 1, then (1 + α)² would be zero, since equal terms cancel in pairs. So the only choice that could allow division by every nonzero state is both lights, 1 + α.',
            'On veut pouvoir défaire une multiplication par le bleu. Elle envoie déjà 0 sur 0 et 1 sur α. Si α² valait 1, alors (1 + α)² vaudrait zéro puisque les termes identiques s’annulent par paires. Pour espérer diviser par tout état non nul, il ne reste que les deux lampes, 1 + α.',
            '青を掛けたあとに元へ戻せるようにします。すでに 0 は 0 に、1 は α に移るので、α² はそのどちらにもできません。1 にすると同じ項が二つずつ消えて (1 + α)² が 0 になってしまいます。0 以外のどの状態でも割れる可能性があるのは、両方が点灯する 1 + α だけです。',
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
          note: t(
            'The notebook writes {1,1,1} for the rule 1 + x + x² = 0, listing coefficients from the constant upward. Replacing x by α gives our rule for α².',
            'Le carnet note {1,1,1} la règle 1 + x + x² = 0, en partant du coefficient constant. Remplacer x par α redonne notre règle pour α².',
            'ノートの {1,1,1} は 1 + x + x² = 0 の係数を定数項から並べたものです。x に α を入れると α² の規則が得られます。',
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
            'Multiplying by α moves one step around the triangle 1 → α → 1 + α → 1. To undo it, move two steps forward. That means multiplying by α², or 1 + α. These two states undo each other and 1 undoes itself. A number system with the usual arithmetic laws and division by every nonzero element is called a field.',
            'Multiplier par α fait un pas sur le triangle 1 → α → 1 + α → 1. Pour revenir, faites deux pas en avant. Cela revient à multiplier par α², soit 1 + α. Ces deux états sont inverses et 1 est son propre inverse. Avec les lois usuelles du calcul et la division par tout élément non nul, on obtient un corps.',
            'α を掛けると三角形 1 → α → 1 + α → 1 を 1 歩進みます。戻るには前へ 2 歩、つまり α² = 1 + α を掛けます。この二つは互いに逆数で、1 の逆数は 1。通常の計算法則が成り立ち、0 以外のどの数でも割れるこのような数の体系を体と呼びます。',
          ),
          formula: '\\alpha^{-1}=1+\\alpha',
        },
        {
          heading: t('The cross term disappears', 'Le terme croisé disparaît', '交差項が消える'),
          body: t(
            'Here 1 + 1 = 0, a property called characteristic two. When we square a sum, its cross term appears twice and cancels. So squaring before adding gives the same result as squaring afterwards. Squaring also respects products. This symmetry is called the Frobenius map.',
            'Ici 1 + 1 = 0. On dit que la caractéristique vaut deux. Dans le carré d’une somme, le produit croisé apparaît deux fois et s’annule. On peut donc élever au carré avant ou après l’addition. Les produits sont aussi préservés. Cette symétrie s’appelle l’application de Frobenius.',
            'ここでは 1 + 1 = 0 です。この性質を「標数が 2」といいます。和を二乗すると交差項は二つ現れて消えます。だから先に二乗してから足しても、足してから二乗しても同じ。積も保たれます。この対称性をフロベニウス写像と呼びます。',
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
