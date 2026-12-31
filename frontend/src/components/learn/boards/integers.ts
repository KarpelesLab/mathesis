import { text as t, type Course } from '../../../courseTypes'
export default {
  id: 'integers',
  title: t('How big can an integer get?', 'Jusqu’où peut-on compter ?', '整数はどこまで大きくなる？'),
  subtitle: t(
    'Pack thirteen cubes in pairs, then follow a single carry beyond the last of 64 bits.',
    'Groupez treize cubes par deux et suivez une retenue au-delà du 64ᵉ bit.',
    '13 個の立方体を 2 個ずつまとめ、繰り上がりが 64 ビットを超えるまで追います。',
  ),
  lessons: [
    {
      id: 'groups',
      title: t('Packing in pairs', 'Des paquets de deux', '2 個ずつまとめる'),
      references: ['BaseForm', 'FromDigits', 'BitCount'],
      expression: '{BaseForm[13,2],FromDigits[{1,1,0,1},2],BitCount[13]}',
      steps: [
        {
          heading: t('Thirteen loose cubes', 'Treize cubes en vrac', 'ばらばらの 13 個'),
          body: t(
            'Suppose you have to tell someone how many cubes to send. Marking one stroke per cube works, but the message gets long. Can we say the same thing with just four switches?',
            'Pour indiquer combien de cubes envoyer, on peut tracer un trait par cube. Le message devient vite long. Pourrait-on donner le même nombre avec quatre interrupteurs ?',
            '立方体を何個送ってほしいか伝えます。1 個につき線を 1 本引くと、数が多いと大変です。四つのスイッチだけで同じ数を伝えられるでしょうか。',
          ),
          animated: true,
        },
        {
          heading: t(
            'Two of a kind make the next size',
            'Deux paquets identiques, un plus grand',
            '同じ大きさのものを二つずつ',
          ),
          body: t(
            'Make six pairs and keep the spare cube. Join the pairs into three squares of four. Stack two squares into a block of eight. Now no two packages have the same size.',
            'Formez six paires et gardez le cube isolé. Assemblez les paires en trois carrés de quatre. Empilez deux carrés en un bloc de huit. Chaque paquet a maintenant une taille différente.',
            '6 組のペアと余り 1 個。ペアをさらに二つずつ合わせると、4 個の正方形が三つできます。そのうち二つを重ねて 8 個のブロックにすると、どのまとまりも大きさが異なります。',
          ),
          formula: '13=8+4+1',
        },
        {
          heading: t('Leave a space for two', 'Garder une place pour deux', '2 の場所を空けておく'),
          body: t(
            'Label the switches 8, 4, 2 and 1. Turn on the ones we used. A one means on, a zero means off. Each switch records a binary digit, or bit. The dark switch matters because it keeps the others in their places.',
            'Numérotez les interrupteurs 8, 4, 2 et 1. Allumez ceux qui servent. Chacun code un chiffre binaire, ou bit. Un 1 signifie allumé, un 0 éteint. Le zéro garde la place du paquet manquant.',
            'スイッチに 8、4、2、1 と書き、使ったものをオンにします。オンを 1、オフを 0 で書いたのが 2 進数の 1 桁、つまり 1 ビットです。0 は空いた場所を示す大事な桁です。',
          ),
          note: t(
            'The small 2 gives the base. Read 1101 as one eight, one four, no twos and one unit.',
            'Le petit 2 indique la base. Lisons 1101 comme un huit, un quatre, aucun deux et une unité.',
            '右下の小さな 2 は 2 進法の印です。1101 は 8 が一つ、4 が一つ、2 はなし、1 が一つです。',
          ),
          formula: '(1101)_2=1\\cdot8+1\\cdot4+0\\cdot2+1\\cdot1',
        },
      ],
    },
    {
      id: 'carries',
      title: t('Where does a carry go?', 'Où passe la retenue ?', '繰り上がりの行き先'),
      references: ['BitShiftLeft', 'BitShiftRight', 'BaseForm'],
      expression: '{BaseForm[{13,3,13+3},2],BitShiftLeft[16,1]}',
      steps: [
        {
          heading: t('Add three cubes', 'Ajouter trois cubes', 'さらに 3 個'),
          body: t(
            'The switches for thirteen show 1101, one pack of eight, one of four and one loose cube. Add three more cubes as a pair and a single, written 0011. Now the rightmost column holds two singles. A switch can only show 0 or 1. Where should the pair go?',
            'Les interrupteurs de treize indiquent 1101, soit un paquet de huit, un de quatre et un cube isolé. Ajoutons trois cubes, une paire et un cube seul, soit 0011. La colonne de droite contient deux cubes. Un interrupteur n’affiche que 0 ou 1. Où mettre la paire ?',
            '13 を表す 1101 は、8 個の束、4 個の束、ばらの 1 個です。さらに 3 個を 2 個の組と 1 個に分け、0011 と書いて下に並べます。右端には 1 個が二つ。でもスイッチが示せるのは 0 か 1 だけ。2 個の組をどこに移せばよいでしょう。',
          ),
          formula: '3=(0011)_2',
        },
        {
          heading: t('Watch one carry travel', 'Suivre la retenue', '繰り上がりが伝わる'),
          body: t(
            'Turn off the ones switch and carry a pair one place left. A pair was already waiting there. Exchange both pairs for a four. Meet another four, then another eight. Each exchange clears a switch until a new switch lights up at sixteen.',
            'Éteignez l’interrupteur des unités et portez une paire d’un cran à gauche. Une paire y attend déjà. Échangez les deux contre un paquet de quatre. On rejoint un autre quatre, puis un autre huit. Chaque échange éteint un interrupteur jusqu’à ce qu’un nouveau s’allume à seize.',
            '一の位を消して、2 個の組を左へ繰り上げます。そこにはすでに 1 組あるので、合わせて 4 個に交換。隣にも 4 個があり、その左には 8 個があります。交換のたびにスイッチが消え、最後に 16 の位が新しく点灯します。',
          ),
          formula: '(1101)_2+(0011)_2=(10000)_2',
        },
        {
          heading: t('A shortcut for doubling', 'Un raccourci pour doubler', '倍にする近道'),
          body: t(
            'Each column is worth twice its right-hand neighbour. Slide every bit one place to the left and fill the gap with zero. This left shift doubles any nonnegative integer if we keep the new column.',
            'Chaque colonne vaut deux fois sa voisine de droite. Décalez tous les bits d’un cran vers la gauche et ajoutez un zéro à droite. En gardant la nouvelle colonne, on double ainsi tout entier positif ou nul.',
            'どの桁も右隣の 2 倍です。全ビットを左に一つずらし、右端に 0 を入れます。新しい桁を残せば、この左シフトでどんな非負整数も 2 倍になります。',
          ),
          formula: '16\\cdot2=(100000)_2=32',
        },
      ],
    },
    {
      id: 'bytes',
      title: t('Past the last bit', 'Au-delà du dernier bit', '最後のビットの先へ'),
      references: ['IntegerBytes', 'FromIntegerBytes', 'BitRemainder'],
      expression: '{IntegerBytes[2^64-1,"BigEndian",False],IntegerBytes[2^64,"BigEndian",False],(2^64+13)-2^64}',
      steps: [
        {
          heading: t('Eight switches in a row', 'Huit interrupteurs de suite', '8 個で 1 バイト'),
          body: t(
            'A carry can light a switch beyond the row. What if the row has a fixed length? Take a byte, a row of eight bits. Use all eight for the size, with no sign bit. Two choices per switch give 256 patterns. They count from zero to 255.',
            'Une retenue peut allumer un interrupteur au-delà de la rangée. Et si la longueur était fixée ? Prenons un octet, une rangée de huit bits. Utilisons-les tous pour la valeur, sans bit de signe. Deux choix par interrupteur donnent 256 configurations, de zéro à 255.',
            '繰り上がりで列の外に新しいスイッチが必要になります。列の長さが決まっていたらどうでしょう。8 ビットの列を 1 バイトと呼びます。符号には使わず 8 個全部で大きさを表すと、各スイッチに 2 通りの選択があり、0 から 255 までの 256 通りになります。',
          ),
          formula: '1+2+4+\\cdots+128=2^8-1',
        },
        {
          heading: t('Fill eight bytes', 'Remplir huit octets', '8 バイトを埋める'),
          body: t(
            'Each byte to the left counts groups of 256 of its neighbour. With eight full bytes we have 64 ones. One more cube would turn every one into a zero and send a single carry out the far end.',
            'Chaque octet compte des groupes de 256 de son voisin de droite. Huit octets pleins donnent 64 uns. Un seul cube de plus les changerait tous en zéros, en envoyant une retenue à l’extrémité gauche.',
            '左隣のバイトは右のバイト 256 個分を数えます。8 バイトがいっぱいなら 1 が 64 個。あと 1 個足すだけで、すべて 0 になり、繰り上がりが左端から出ます。',
          ),
          formula: '256^8-1=18\\,446\\,744\\,073\\,709\\,551\\,615',
        },
        {
          heading: t('Keep the ninth byte', 'Garder le neuvième octet', '9 バイト目を残す'),
          body: t(
            'An unsigned 64-bit counter that wraps would show zero. An arbitrary-precision integer grows to hold the carry, limited by available memory. In the notebook, add thirteen to this huge power of two and subtract the power again. Every cube survives.',
            'Un compteur non signé de 64 bits qui boucle afficherait zéro. Un entier en précision arbitraire grandit pour garder la retenue, dans la limite de la mémoire disponible. Dans le carnet, ajoutez treize à cette puissance de deux puis retranchez la puissance. Les treize cubes sont là.',
            '64 ビットの符号なしカウンターが一周すれば表示は 0 です。多倍長整数ならメモリの許す限り桁を伸ばして繰り上がりを残せます。ノートでこの大きな数に 13 を足して元の数を引くと、13 個がそっくり残ります。',
          ),
          formula: '(2^{64}+13)-2^{64}=13',
        },
      ],
    },
  ],
} satisfies Course
