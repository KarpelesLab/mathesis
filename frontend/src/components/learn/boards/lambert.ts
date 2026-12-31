import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'lambert',
  title: t('The Lambert W function', 'La fonction W de Lambert', 'ランベルトの W 関数'),
  subtitle: t(
    'A pulse reaches a given height twice. How can a single formula give both times?',
    'Une impulsion atteint deux fois la même hauteur. Comment une seule formule donne-t-elle les deux instants ?',
    '同じ高さを 2 度通るパルス。一つの式で両方の時刻を求められるでしょうか。',
  ),
  lessons: [
    {
      id: 'product',
      title: t('Two effects compete', 'Deux effets en concurrence', '二つの効果が競う'),
      references: ['Plot', 'Exp'],
      expression: 'Plot[{t,Exp[-t],t*Exp[-t]},{t,0,4}]',
      steps: [
        {
          heading: t('A rising input', 'Une entrée qui monte', '増える入力'),
          body: t(
            'Feed a signal into a device. At time zero its value is zero. After one second it is one, then two, then three. The input is a straight ramp.',
            'Envoyons un signal à un appareil. À l’instant zéro il vaut zéro. Après une seconde il vaut un, puis deux, puis trois. Cette entrée est une rampe rectiligne.',
            '装置に信号を入れます。最初は 0。1 秒後に 1、次は 2、3 と増えます。入力は直線的に上がります。',
          ),
          formula: 'u(t)=t',
        },
        {
          heading: t('A fading multiplier', 'Un facteur qui diminue', '減衰する倍率'),
          body: t(
            'The device passes a diminishing fraction of its input. Each second the fraction is multiplied by 1/e, about 0.368. To find the output multiply the rising value by this falling fraction.',
            'L’appareil transmet une fraction décroissante de l’entrée. Chaque seconde la fraction est multipliée par 1/e, soit environ 0,368. Multiplions l’entrée croissante par cette fraction pour obtenir la sortie.',
            '装置が通す割合はだんだん小さくなります。1 秒ごとに 1/e 倍、約 0.368 倍になります。増える入力にこの割合を掛けると出力です。',
          ),
          formula: 'h(t)=t\\,e^{-t}',
          note: t(
            'At two seconds the input is 2 and the fraction left is about 0.135. The output is about 0.271, just above a quarter.',
            'Au bout de deux secondes l’entrée vaut 2 et la fraction restante environ 0,135. La sortie vaut environ 0,271, juste au-dessus d’un quart.',
            '2 秒では入力は 2、残る割合は約 0.135。出力は約 0.271 で 1/4 を少し上回ります。',
          ),
        },
        {
          heading: t('One pulse, two crossings', 'Une impulsion, deux passages', '一つの山、二つの交点'),
          body: t(
            'At first the ramp wins and the signal rises. After one second the fading multiplier wins. A detector set to one quarter sees the pulse cross upward and later downward. We want both times.',
            'Au début la rampe l’emporte. Après une seconde la décroissance domine. Un détecteur réglé à un quart voit passer le signal à la montée puis à la descente. Cherchons les deux instants.',
            '初めは入力の増加が勝ち、1 秒後からは減衰が勝ちます。検出器を 1/4 に設定すると、上りと下りで一度ずつ通ります。その両方の時刻を求めます。',
          ),
          formula: 't\\,e^{-t}=\\tfrac14',
        },
      ],
    },
    {
      id: 'inverse',
      title: t('Undo a product', 'Inverser un produit', '積を逆にたどる'),
      references: ['RealFunction', 'Exp'],
      expression: '{RealFunction["lambert_w",{1}],RealFunction["lambert_w",{-1/4}]}',
      steps: [
        {
          heading: t(
            'Give the repeated input one name',
            'Nommer l’entrée commune',
            '二度出てくるものに名前をつける',
          ),
          body: t(
            'When does the fading pulse t e⁻ᵗ reach 1/4? Taking a logarithm gives log t − t, with t still in two places. Multiply the original equation by −1 and call −t by a new name w. Now the number in front and the exponent are identical.',
            'Quand l’impulsion t e⁻ᵗ atteint-elle 1/4 ? Prendre le logarithme donne log t − t, avec t encore à deux endroits. Multiplions l’équation initiale par −1 et appelons w la quantité −t. Le facteur devant l’exponentielle et l’exposant sont désormais identiques.',
            '弱まる信号 t e⁻ᵗ が 1/4 になるのはいつでしょう。対数を取っても log t − t と t が二か所に残ります。元の式に −1 を掛けて −t を w と置くと、手前の数と指数が一致します。',
          ),
          formula: 'w e^w=-\\tfrac14',
        },
        {
          heading: t('Reverse the arrows', 'Retourner les flèches', '矢印を逆にする'),
          body: t(
            'Feed w into the rule that multiplies it by its exponential. Lambert W goes backward. For a positive output there is one real answer. For example the input giving one is about 0.567143.',
            'La règle multiplie w par son exponentielle. La fonction W de Lambert remonte ce calcul. Pour une sortie positive, il y a une seule entrée réelle. Celle qui donne un vaut environ 0,567143.',
            'w にその指数関数を掛けます。この計算を逆にたどるのがランベルトの W 関数です。正の出力なら実数の答えは一つです。例えば 1 を出す入力は約 0.567143 です。',
          ),
          formula: 'W(z)e^{W(z)}=z',
        },
        {
          heading: t('Return to negative output', 'Revenir aux valeurs négatives', '負の出力に戻る'),
          body: t(
            'For −1/4 there are two possible inputs. First follow the rising part of the curve, where w is at least −1. This choice is called the principal branch W₀. Reverse the sign to recover the earlier time.',
            'Pour −1/4 il existe deux entrées. Suivons d’abord la partie croissante, où w vaut au moins −1. Ce choix est la branche principale W₀. Changeons le signe pour retrouver le premier instant.',
            '−1/4 には二つの入力があります。まず w が −1 以上の右上がりの側をたどります。これが主枝 W₀ です。符号を戻すと早い方の時刻になります。',
          ),
          formula: 't_1=-W_0(-1/4)\\approx0.3574',
          note: t(
            'A branch chooses one answer consistently. On this branch the allowed times run from zero to the peak at one second.',
            'Une branche choisit une réponse de manière cohérente. Ici les temps possibles vont de zéro au sommet à une seconde.',
            '枝とは複数の答えの一つを一貫して選ぶ規則です。この枝での時刻は 0 から頂点の 1 秒までです。',
          ),
        },
      ],
    },
    {
      id: 'branches',
      title: t('Keep track of both answers', 'Conserver les deux réponses', '二つの答えを追う'),
      references: ['RealFunction', 'DerivativeAt'],
      expression: '{RealFunction["lambert_wm1",{-1/4}],DerivativeAt[t*Exp[-t],{t,1,1}]}',
      steps: [
        {
          heading: t('The other branch', 'L’autre branche', 'もう一つの枝'),
          body: t(
            'The pulse t e⁻ᵗ first reaches 1/4 near 0.3574 seconds. For the later crossing t exceeds one, so w = −t is below −1. Follow this second branch, W₋₁, at −1/4. It gives −2.1533. Reverse the sign and the delay between crossings is about 1.796 seconds.',
            'Le signal t e⁻ᵗ atteint 1/4 vers 0,3574 seconde. Au second passage t dépasse un, donc w = −t est sous −1. La seconde branche W₋₁ donne −2,1533 en −1/4. En changeant le signe on trouve environ 1,796 seconde entre les deux passages.',
            '信号 t e⁻ᵗ が初めて 1/4 に届くのは約 0.3574 秒です。次の時刻 t は 1 より大きいので w = −t は −1 未満。二つ目の枝 W₋₁ に −1/4 を入れると −2.1533 です。符号を戻すと二つの時刻の差は約 1.796 秒です。',
          ),
          formula: 't_2=-W_{-1}(-1/4)\\approx2.1533',
        },
        {
          heading: t('The answers merge', 'Les réponses se rejoignent', '答えが重なる'),
          body: t(
            'Raise the detector toward the peak. The two times approach one second from opposite sides. The slope of the pulse is zero there. At the corresponding input −1/e, both real branches of W give −1.',
            'Relevons le seuil vers le sommet. Les deux instants tendent vers une seconde de part et d’autre. La pente y est nulle. Pour l’entrée correspondante −1/e, les deux branches réelles de W donnent −1.',
            '検出器のしきい値を頂点まで上げます。二つの時刻が両側から 1 秒に近づき、そこで傾きは 0 です。対応する入力 −1/e では W の二つの実数の枝がどちらも −1 になります。',
          ),
          formula: "h'(t)=(1-t)e^{-t}",
        },
        {
          heading: t('A threshold that never fires', 'Un seuil jamais atteint', '一度も鳴らない設定'),
          body: t(
            'Set the threshold to 0.4. It sits above the maximum possible output. No real time can trigger this detector. In the inverse equation, −0.4 is below the minimum of w times its exponential. Both pictures say the same thing.',
            'Réglons le seuil à 0,4. Il dépasse la sortie maximale. Aucun instant réel ne déclenche le détecteur. Dans l’équation inverse, −0,4 est inférieur au minimum du produit de w par son exponentielle. Les deux images concordent.',
            'しきい値を 0.4 にすると最大出力より高いため、どの時刻にも検出できません。逆の式では −0.4 が w とその指数関数の積の最小値より小さくなります。二つの図が同じ答えを示します。',
          ),
          formula: '0.4>1/e',
        },
      ],
    },
  ],
} satisfies Course
