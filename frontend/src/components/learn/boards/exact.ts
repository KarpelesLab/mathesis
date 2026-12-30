import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'exact',
  title: t('Will the cube fit?', 'Le cube va-t-il rentrer ?', '立方体は箱に入る？'),
  subtitle: t(
    'Merge two cubes, magnify a hairline gap and decide which thin spacer fits using exact algebraic numbers.',
    'Réunissez deux cubes, agrandissez un interstice et choisissez la bonne cale avec des nombres algébriques exacts.',
    '二つの立方体を一つにし、小さな隙間を拡大して、代数的数を使って何ミリの薄板が入るか厳密に判定します。',
  ),
  lessons: [
    {
      id: 'volume',
      title: t('Twice the volume', 'Le double du volume', '体積を 2 倍にする'),
      references: ['RealRadical', 'AlgebraicRoot'],
      expression: '{RealRadical[2,3],RealRadical[2,3]^3,AlgebraicRoot[{-2,0,0,1},1]}',
      steps: [
        {
          heading: t('Two blocks of wax', 'Deux blocs de cire', 'ろうの塊が二つ'),
          body: t(
            'Each wax cube measures one metre along every edge. Melt the two together and recast all the wax into one larger cube. Assume the volume stays the same. How long will the new edge be?',
            'Deux cubes de cire mesurent chacun un mètre de côté. Faisons-les fondre ensemble et moulons toute la cire en un seul cube. Supposons le volume conservé. Combien mesurera la nouvelle arête ?',
            '一辺 1 メートルのろうの立方体が二つあります。二つを溶かして一つの大きな立方体にします。体積は変わらないとして、新しい辺の長さはいくつでしょうか。',
          ),
          formula: '1\\,\\mathrm m^3+1\\,\\mathrm m^3=2\\,\\mathrm m^3',
        },
        {
          heading: t('Why doubling the edge fails', 'Pourquoi ne pas doubler l’arête ?', '辺を 2 倍にすると？'),
          body: t(
            'A two-metre edge gives two places across, two behind and two layers high. That would take eight of our blocks. Our two blocks make a cube with an edge somewhere between one and two metres.',
            'Avec deux mètres de côté, on loge deux blocs en largeur, deux en profondeur et deux couches en hauteur. Il faudrait huit blocs. Les deux nôtres donnent un cube dont l’arête mesure entre un et deux mètres.',
            '一辺を 2 メートルにすると、横に 2 個、奥に 2 個、高さは 2 段。全部で 8 個必要です。手元の 2 個から作る立方体の一辺は、1 メートルと 2 メートルの間になります。',
          ),
          formula: '2^3=8',
        },
        {
          heading: t('Name the missing length', 'Nommer la longueur cherchée', '求める長さに名前を付ける'),
          body: t(
            'Call the edge length in metres x. Its cube must equal two. The unique real solution is the cube root of two. In the notebook RealRadical takes that root directly. AlgebraicRoot uses the coefficients of x³ − 2, constant first, and selects real root number one. The displayed decimal is only a preview.',
            'Appelons x la longueur en mètres. Son cube doit valoir deux. L’unique solution réelle est la racine cubique de deux. Dans le carnet, RealRadical donne cette racine. AlgebraicRoot lit les coefficients de x³ − 2 en commençant par la constante et choisit la première racine réelle. Le décimal affiché est un aperçu.',
            '辺の長さをメートル単位で x とします。3 乗して 2 になる唯一の実数が 2 の立方根です。ノートでは RealRadical で直接求められます。AlgebraicRoot では x³ − 2 の係数を定数項から並べ、実根の 1 番目を選びます。表示は小数近似でも値は正確です。',
          ),
          formula: 'x^3-2=0,\\qquad x=\\sqrt[3]{2}',
        },
      ],
    },
    {
      id: 'clearance',
      title: t('A gap hidden by rounding', 'Un écart masqué par l’arrondi', '丸めると見えない隙間'),
      references: ['PolynomialSign', 'AlgebraicRoot', 'AlgebraicValue'],
      expression:
        '{PolynomialSign[{-63,50},AlgebraicRoot[{-2,0,0,1},1]],AlgebraicValue[{250047,0,0,-125000},AlgebraicRoot[{-2,0,0,1},1]]}',
      steps: [
        {
          heading: t('Two identical readings', 'Deux lectures identiques', '同じ表示の二つの長さ'),
          body: t(
            'Our box has an inside edge of exactly 1.26 metres. Keep the cube’s faces parallel to the walls. To the nearest centimetre the cube also measures 1.26 metres. Equal readings leave open three possibilities. The cube may fit loosely, fit exactly or be too large.',
            'Notre boîte mesure exactement 1,26 mètre de côté à l’intérieur. Gardons les faces du cube parallèles aux parois. Au centimètre près, le cube mesure aussi 1,26 mètre. Il peut rester du jeu, y avoir contact exact ou manquer de place.',
            '箱の内寸は一辺ちょうど 1.26 メートル。立方体の面を箱の壁と平行にします。センチメートル単位に丸めると立方体も 1.26 メートルです。同じ表示でも、隙間がある、ぴったり、入らない、の 3 通りが考えられます。',
          ),
          formula: 'x\\approx1.26,\\qquad b=1.26',
        },
        {
          heading: t(
            'Change to two-centimetre units',
            'Prendre deux centimètres pour unité',
            '2 センチメートルを単位にする',
          ),
          body: t(
            'Fifty of these units span a metre. The box is exactly 63 units wide. The cube is 50x units wide. Compare their volumes in these smaller units. The box has 47 little cubes of space to spare. For cubes, the greater volume means the longer edge.',
            'Cinquante de ces unités font un mètre. La boîte en mesure exactement 63 et le cube 50x. Comparons leurs volumes dans ces petites unités. La boîte offre 47 petits cubes de plus. Pour deux cubes, le plus grand volume correspond à la plus longue arête.',
            '1 メートルはこの単位で 50 個分です。箱の幅はちょうど 63、立方体は 50x。小さな立方体を単位に体積を比べると、箱の方が 47 個分多く入ります。立方体同士なら、体積が大きい方が辺も長くなります。',
          ),
          formula: '63^3=250047,\\quad(50x)^3=125000\\cdot2=250000',
        },
        {
          heading: t('Ask only for the sign', 'Demander seulement le signe', '符号だけを調べる'),
          body: t(
            'Subtract the box width from the cube width. PolynomialSign reads the list −63, 50 as the expression 50x − 63. It returns −1, meaning the cube is smaller. AlgebraicValue can check the volume difference exactly. The 47 is a volume in small cubes, so we still need to find the width of the gap.',
            'Retranchons la largeur de la boîte de celle du cube. PolynomialSign lit la liste −63, 50 comme 50x − 63. Le résultat −1 signifie que le cube est plus petit. AlgebraicValue vérifie la différence exacte des volumes. Les 47 petits cubes mesurent un volume. Reste à trouver la largeur du jeu.',
            '立方体の幅から箱の幅を引きます。PolynomialSign は係数 −63、50 を 50x − 63 と読み、立方体が小さいことを示す −1 を返します。体積の差は AlgebraicValue で正確に確かめられます。47 は体積を表すので、隙間の幅はまだ分かりません。',
          ),
          formula: '\\operatorname{sgn}(50x-63)=-1',
        },
      ],
    },
    {
      id: 'shims',
      title: t('Which spacer fits?', 'Quelle cale choisir ?', 'どの薄板が入る？'),
      references: ['PolynomialSign', 'RealRadical'],
      expression:
        '{PolynomialSign[{-12599,10000},RealRadical[2,3]],PolynomialSign[{-125993,100000},RealRadical[2,3]],PolynomialSign[{-125992,100000},RealRadical[2,3]]}',
      steps: [
        {
          heading: t('Leave room under the cube', 'Glisser une cale sous le cube', '底に薄板を入れる'),
          body: t(
            'Slide a flat spacer under the cube. A tenth of a millimetre would leave 1.2599 metres of headroom. Compare the cube with this new limit. The sign is positive, so the spacer is too thick. We have trapped the gap between zero and a tenth of a millimetre.',
            'Plaçons une cale plate sous le cube. Avec un dixième de millimètre, il resterait 1,2599 mètre de hauteur. Le signe de la différence est positif. La cale est trop épaisse. Le jeu est compris entre zéro et un dixième de millimètre.',
            '底に薄板を入れます。厚さ 0.1 ミリメートルなら、残る高さは 1.2599 メートルです。立方体からこの上限を引くと正なので、板が厚すぎます。隙間は 0 より大きく 0.1 ミリメートルより小さいと分かりました。',
          ),
          formula: '10000x-12599>0',
        },
        {
          heading: t(
            'Zoom to hundredths of a millimetre',
            'Passer au centième de millimètre',
            '0.01 ミリメートルまで拡大する',
          ),
          body: t(
            'There are 100,000 of these tiny units in one metre. The inner height of the box is now 126,000 units. A spacer seven units thick leaves 125,993. One eight units thick leaves 125,992. The cube is shorter than the first opening and taller than the second.',
            'Un mètre contient 100 000 de ces unités. La hauteur de la boîte vaut donc 126 000. Une cale de sept unités en laisse 125 993. Une cale de huit en laisse 125 992. Le cube est moins haut que la première ouverture et plus haut que la seconde.',
            '1 メートルはこの小さな単位で 100,000 個分。箱の高さは 126,000 個分です。厚さ 7 の板なら 125,993、厚さ 8 なら 125,992 が残ります。立方体は前者の隙間より低く、後者より高いと判定できます。',
          ),
          formula: '125992<100000x<125993',
        },
        {
          heading: t(
            'An exact decision with an interval',
            'Une décision exacte par encadrement',
            '範囲だけで厳密に決まる',
          ),
          body: t(
            'Subtract these bounds from the inside height. The order reverses. The gap is strictly between 0.07 and 0.08 millimetres. The thinner spacer fits. This decision assumes perfect dimensions. In a workshop the measurement uncertainty also needs to be smaller than the margin.',
            'Retranchons les bornes de la hauteur intérieure. L’ordre s’inverse. Le jeu est strictement compris entre 0,07 et 0,08 millimètre. La cale fine passe. Ces dimensions sont idéales. En atelier, l’incertitude de mesure doit aussi être inférieure à la marge.',
            '箱の高さから上下の限界を引くと順序が逆になります。隙間は 0.07 ミリメートルより大きく 0.08 ミリメートルより小さいので、薄い方だけ入ります。これは寸法が理想通りの場合です。実際の作業では測定の不確かさも余裕より小さい必要があります。',
          ),
          formula: '7<126000-100000x<8',
        },
      ],
    },
  ],
} satisfies Course
