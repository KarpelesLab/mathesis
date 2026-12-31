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
          note: t(
            'An equation together with a choice of root identifies the length exactly. That lets us compare it with the size of a box without choosing how many decimals to keep.',
            'Une équation et le choix de la racine déterminent la longueur exacte. On peut alors la comparer à la taille d’une boîte sans choisir le nombre de décimales à garder.',
            '方程式とどの根かを指定すれば長さが正確に決まります。何桁まで残すか決めずに箱の寸法と比べられます。',
          ),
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
            'The cube made from two cubic metres of wax has edge x = ∛2 metres. Our box has an inside edge of exactly 1.26 metres. Keep the cube’s faces parallel to the walls. To the nearest centimetre the cube also measures 1.26 metres. Equal readings leave open three possibilities. The cube may fit loosely, fit exactly or be too large.',
            'Le cube de deux mètres cubes de cire a pour arête x = ∛2 mètres. Notre boîte mesure exactement 1,26 mètre de côté à l’intérieur. Gardons les faces du cube parallèles aux parois. Au centimètre près, le cube mesure aussi 1,26 mètre. Il peut rester du jeu, y avoir contact exact ou manquer de place.',
            '体積 2 立方メートルのろうの立方体の一辺は x = ∛2 メートルです。箱の内寸は一辺ちょうど 1.26 メートル。立方体の面を箱の壁と平行にします。センチメートル単位に丸めると立方体も 1.26 メートルです。同じ表示でも、隙間がある、ぴったり、入らない、の 3 通りが考えられます。',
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
            'Use a two-centimetre unit. Fifty units make one metre, so the box is exactly 63 units wide and the cube is 50x units wide. Compare volumes in cubes of this unit. The box has room for 47 more. Since both shapes are cubes, the larger volume also has the longer edge.',
            'Prenons une unité de deux centimètres. Cinquante unités font un mètre. La boîte mesure donc exactement 63 unités et le cube 50x. Comparons les volumes en petits cubes de cette unité. La boîte en contient 47 de plus. Pour deux cubes, le plus grand volume a aussi la plus longue arête.',
            '2 センチメートルを 1 単位にします。50 単位で 1 メートルなので、箱の幅はちょうど 63 単位、立方体は 50x 単位です。この単位の小さな立方体で体積を比べると箱が 47 個分大きくなります。両方とも立方体なので体積が大きい方が一辺も長くなります。',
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
            'The cube fits inside a box 1.26 metres high. How much space is left? A spacer 0.1 millimetres thick would leave 1.2599 metres for the cube. The positive sign below means the cube is taller. The gap must be less than 0.1 millimetres.',
            'Le cube entre dans la boîte de 1,26 mètre de haut. Quel espace reste-t-il ? Une cale de 0,1 millimètre laisserait 1,2599 mètre au cube. Le signe positif indique que le cube est plus haut. Le jeu est donc inférieur à 0,1 millimètre.',
            '高さ 1.26 メートルの箱に立方体は収まります。隙間はどれくらいでしょう。厚さ 0.1 ミリメートルの板を入れると残りは 1.2599 メートルです。下の符号が正なので立方体の方が高く、隙間は 0.1 ミリメートル未満です。',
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
            'Zoom in to hundredths of a millimetre. There are 100,000 per metre, so the box is 126,000 units high. A spacer seven units thick leaves 125,993. A spacer eight units thick leaves 125,992. The cube is shorter than the first opening and taller than the second.',
            'Passons aux centièmes de millimètre. Un mètre en contient 100 000, donc la boîte mesure 126 000 unités. Une cale de sept unités en laisse 125 993, une cale de huit en laisse 125 992. Le cube est moins haut que la première ouverture et plus haut que la seconde.',
            '0.01 ミリメートル単位に拡大します。1 メートルは 100,000 単位なので箱の高さは 126,000 単位。厚さ 7 単位の板なら残りは 125,993、8 単位なら 125,992。立方体の高さは前者より小さく後者より大きいです。',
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
