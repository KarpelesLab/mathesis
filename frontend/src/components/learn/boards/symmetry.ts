import { text as t, type Course } from '../../../courseTypes'

export default {
  id: 'symmetry',
  title: t('Symmetry and groups', 'Symétries et groupes', '対称性と群'),
  subtitle: t(
    'Turn and flip a triangular tile. Its six symmetries give us a first example of an algebraic group.',
    'Tournez et retournez une pièce triangulaire. Ses six symétries donnent un premier exemple de groupe algébrique.',
    '三角形のタイルを回したり裏返したりして、六つの対称操作から代数の「群」を学びます。',
  ),
  lessons: [
    {
      id: 'rotations',
      title: t('A tile that fits again', 'Une pièce qui reprend sa place', '回してもぴったり合うタイル'),
      references: ['Mod'],
      expression: 'Mod[8,3]',
      steps: [
        {
          heading: t('Mark the corners', 'Repérer les coins', '頂点に印を付ける'),
          body: t(
            'An equilateral triangle has three equal sides. Set a triangular tile into a matching outline. Number the fixed positions 0, 1 and 2. Temporary labels A, B and C travel with the tile so we can tell which corner is which.',
            'Un triangle équilatéral a trois côtés égaux. Posons une pièce de cette forme dans son contour. Numérotons les places fixes 0, 1 et 2. Des étiquettes A, B et C suivent la pièce pour distinguer ses sommets.',
            '正三角形には同じ長さの辺が三つあります。同じ形の枠に三角形のタイルを置き、枠の位置に 0、1、2 と番号を振ります。タイルの角には動きを追えるように A、B、C の印を付けます。',
          ),
          note: t(
            'A symmetry is a move that makes the outline fit exactly again. Ignore the labels when checking the fit.',
            'Une symétrie est un mouvement qui superpose exactement le contour à lui-même. Les étiquettes servent uniquement à suivre le mouvement.',
            '動かした後の輪郭が元とぴったり重なる操作を対称操作といいます。印は動きを見るためのものです。',
          ),
        },
        {
          animated: true,
          heading: t('One third of a turn', 'Un tiers de tour', '3 分の 1 回転'),
          body: t(
            'Turn the tile counterclockwise around its centre. After 120 degrees it fits again. A reaches position 1, B reaches 2 and C returns to the top at 0. Call this basic rotation r.',
            'Faisons pivoter la pièce autour de son centre dans le sens inverse des aiguilles d’une montre. À 120 degrés elle rentre à nouveau. A arrive en 1, B en 2 et C en haut, en 0. Appelons r cette rotation de base.',
            '中心のまわりに反時計回りに回すと、120 度で再び枠に合います。A は位置 1、B は 2、C は頂上の 0 に来ました。この基本の回転を r と呼びます。',
          ),
          formula: '360^\\circ\\div3=120^\\circ',
        },
        {
          animated: true,
          heading: t('Three turns bring us home', 'Trois rotations et retour au départ', '3 回で元通り'),
          body: t(
            'Applying r twice is written r². After three applications every label is back at its starting position. This has the same effect as doing nothing, the identity move e. Any number of turns reduces to the remainder after division by three.',
            'Appliquer r deux fois s’écrit r². Après trois rotations chaque étiquette revient à sa place initiale. L’effet est celui du mouvement qui ne change rien, l’identité e. Tout nombre de rotations se ramène au reste de sa division par trois.',
            'r を 2 回行うことを r² と書きます。3 回で印はすべて元の位置に戻り、何もしない操作と同じ結果になります。この操作が恒等変換 e です。何回転させても、回数を 3 で割った余りだけ行えば同じ結果です。',
          ),
          note: t(
            'For eight turns, set aside two complete groups of three. The two turns left over determine where the labels end up.',
            'Sur huit rotations, retirons deux groupes de trois. Les deux rotations qui restent déterminent la position finale des lettres.',
            '8 回のうち、元に戻る 3 回分を 2 組取り除きます。残りの 2 回で文字の位置が決まります。',
          ),
          formula: 'r^3=e,\\qquad r^8=r^2',
        },
      ],
    },
    {
      id: 'reflections',
      title: t('Does order matter?', 'L’ordre compte-t-il ?', '順番を変えると？'),
      references: ['Mod'],
      expression: '{Mod[-(0+1),3],Mod[-0+1,3]}',
      steps: [
        {
          animated: true,
          heading: t('Turn the tile over', 'Retourner la pièce', '裏返してみる'),
          body: t(
            'So far A, B and C have kept the same order around the rim. Can a move change that order and still fit? Flip the tile over the vertical line through its top corner. Call this reflection s. It keeps A fixed, and B and C swap sides. No rotation moves just those two corners. A reflection reverses their circular order.',
            'Jusqu’ici, A, B et C ont gardé le même ordre autour du triangle. Peut-on changer cet ordre sans sortir du contour ? Retournons la pièce autour de la ligne verticale qui passe par la pointe du haut. Cette réflexion s fixe A et échange B et C. Aucune rotation ne déplace seulement ces deux sommets. La réflexion inverse leur ordre circulaire.',
            'ここまで A、B、C が周りに並ぶ順番は変わりませんでした。この順番を変えても枠に収まるでしょうか。頂点を通る縦の線を軸にタイルを裏返します。この鏡映を s とします。A は動かず、B と C が入れ替わります。回転だけではこの二つだけを交換できません。鏡映では角をたどる順序が逆になります。',
          ),
          note: t(
            'Flip across the same line twice and the original tile returns.',
            'Deux réflexions par rapport à la même droite ramènent la pièce initiale.',
            '同じ軸で 2 度裏返すと元に戻ります。',
          ),
          formula: 's^2=e',
        },
        {
          animated: true,
          heading: t('Turn first, then flip', 'Tourner puis retourner', '回してから裏返す'),
          body: t(
            'First turn by r. A arrives at the lower left. Now flip across the same fixed vertical line. A ends at the lower right, position 2. Combining moves in order is called composition. We write sr, reading the rightmost move first.',
            'Appliquons d’abord r. A arrive en bas à gauche. Effectuons ensuite la réflexion autour de la même verticale fixe. A termine en bas à droite, en 2. Enchaîner ainsi des mouvements est une composition. On écrit sr, en lisant d’abord le symbole de droite.',
            'まず r で回すと A は左下です。次に、同じ固定された縦の線を軸に裏返すと A は右下の位置 2 に来ます。操作を順に行うことを合成といいます。右側から先に読む約束で sr と書きます。',
          ),
          formula: 'sr(0)=s(r(0))=2',
        },
        {
          animated: true,
          heading: t('Swap the moves', 'Inverser les gestes', '順番を逆にする'),
          body: t(
            'Flip first on the right-hand tile. A stays at the top. Then turn by r. A ends at the lower left, position 1. The same two moves in a different order gave a different answer. These moves do not commute.',
            'Sur la pièce de droite, commençons par la réflexion. A reste en haut. Appliquons ensuite r. A finit en bas à gauche, en 1. Les deux mêmes gestes dans l’autre ordre donnent un résultat différent. Ils ne commutent pas.',
            '右のタイルは先に裏返します。A は頂上のままです。次に r で回すと A は左下の位置 1 に来ます。同じ操作でも順番を変えると結果が違います。この二つの操作は可換ではありません。',
          ),
          formula: 'sr\\ne rs',
          note: t(
            'On position numbers, r adds one and s changes the sign. Take remainders modulo three.',
            'Sur les numéros de place, r ajoute un et s change le signe. Prenez le reste de la division par trois.',
            '位置番号では r は 1 を足し、s は符号を反転します。3 で割った余りを使います。',
          ),
        },
      ],
    },
    {
      id: 'group',
      title: t('Six moves make a group', 'Six gestes forment un groupe', '六つの操作が作る群'),
      references: ['Dot', 'IdentityMatrix'],
      expression: 'Dot[{{1,0,0},{0,0,1},{0,1,0}},{{0,0,1},{1,0,0},{0,1,0}}]',
      steps: [
        {
          heading: t('Why there are exactly six', 'Pourquoi exactement six ?', 'なぜちょうど六つ？'),
          body: t(
            'A can land in any of three positions. For each choice B has two positions left, and C is forced into the last one. The first row shows the three rotations, including e. The second row shows a flip followed by each rotation. They fill all six possibilities.',
            'A peut occuper trois places. Pour chacune, B a deux possibilités et C prend la dernière place. La première ligne donne les trois rotations, dont e. La seconde montre une réflexion suivie de chacune des rotations. Nous avons les six possibilités.',
            'A の行き先は 3 通りです。それぞれについて B は残りの 2 通り、C は最後の場所に決まります。上段は e を含む三つの回転、下段は裏返してからそれぞれの回転を行った結果です。これで 6 通りがそろいました。',
          ),
          formula: '3\\times2\\times1=6',
        },
        {
          heading: t('A multiplication table for moves', 'Une table de composition', '操作の掛け算表'),
          body: t(
            'Take the column move first, then the row move. The cell gives their composition. Every answer is another of our six moves. This property is called closure. Select any cell to see its effect on the tile.',
            'Appliquez le geste de la colonne, puis celui de la ligne. La case donne leur composition. Chaque résultat figure parmi les six gestes. On dit que l’ensemble est stable par composition. Sélectionnez une case pour observer l’effet sur la pièce.',
            '列の操作を先に、行の操作を後に行います。交差するマスが合成した結果です。どの答えも六つの操作のどれかです。これを合成について閉じているといいます。マスを選ぶとタイルの変化が分かります。',
          ),
          note: t(
            'Find column r and row s. The entry r²s says the same final arrangement can be made by flipping first and then turning twice.',
            'Cherchez la colonne r et la ligne s. La case r²s dit qu’on peut aussi obtenir ce résultat en retournant la pièce puis en la tournant deux fois.',
            '列 r と行 s の交点を見ます。そこにある r²s は、先に裏返してから 2 回回しても同じ配置になるという意味です。',
          ),
          formula: 'sr=r^2s',
        },
        {
          heading: t('Every move can be undone', 'Chaque geste peut être annulé', 'すべての操作を元に戻せる'),
          body: t(
            'The row and column marked e leave every move unchanged. The highlighted cells give e as their answer. They show inverse pairs, moves that undo each other. A rotation and a double rotation cancel. Each reflection undoes itself.',
            'La ligne et la colonne de e laissent chaque geste inchangé. Les cases éclairées donnent e comme résultat. Elles indiquent les couples inverses, des gestes qui s’annulent. Une rotation et une double rotation s’annulent. Chaque réflexion est sa propre inverse.',
            'e の行と列では、相手の操作が変わりません。光るマスは結果が e になる組、つまり互いの作用を取り消す逆元の組です。1 回の回転は 2 回の回転で元に戻り、鏡映は自分自身が逆元です。',
          ),
          formula: 'r^{-1}=r^2,\\quad s^{-1}=s',
        },
        {
          heading: t('Grouping without reordering', 'Regrouper sans changer l’ordre', '順番を保ったまままとめる'),
          body: t(
            'In a string of three moves, combine the first two or the last two. The tile follows exactly the same instructions in the same order. This is associativity. Closure, associativity, an identity and inverses make these symmetries a group, called the dihedral group of the triangle.',
            'Pour trois gestes, combinons les deux premiers ou les deux derniers. La pièce suit les mêmes instructions dans le même ordre. C’est l’associativité. Stabilité, associativité, identité et inverses font de ces symétries un groupe, le groupe diédral du triangle.',
            '三つの操作のうち初めの二つを先にまとめても、後ろの二つを先にまとめても、タイルに行う操作と順序は同じです。これが結合法則です。閉じていて、結合法則が成り立ち、単位元と逆元があるため、これらは群を作ります。正三角形の二面体群です。',
          ),
          formula: '(sr)r=s(rr)=rs',
          note: t(
            'The notebook encodes each move by a matrix. A 1 in row i, column j means position j moves to i. Multiplication composes the moves.',
            'Le carnet code chaque geste par une matrice. Un 1 à la ligne i et colonne j signifie que j va en i. Le produit compose les gestes.',
            'ノートでは各操作を行列で表します。i 行 j 列の 1 は、位置 j が i に移るという印です。行列の積が操作の合成になります。',
          ),
        },
      ],
    },
  ],
} satisfies Course
