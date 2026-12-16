// English devotional translation of the Chinese novena.
const englishBasic = [
  ["Our Father", "Our Father, who art in heaven, hallowed be thy name. Thy kingdom come, thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation, but deliver us from evil. Amen."],
  ["Hail Mary", "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."],
  ["Glory Be", "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen."]
];
const adventLitany = [
  "Lord Christ, Son of God Most High, you humbled yourself and came down among us to relieve our suffering.",
  "Come quickly, Lord Christ. Bring us true happiness and peace.",
  "Lord, you are the source of wisdom. You know all things and govern them all.",
  "Come quickly, Lord Christ. Give us knowledge that is truly good for us and the wisdom to use it well.",
  "Lord, you are the key to the kingdom of heaven. You open heaven’s gates to us and unlock the doors of those in prison.",
  "Come quickly, Lord Christ. Bring us lasting freedom and peace.",
  "Lord, you are the rising sun in the east. You drive away the darkness and warm us with your light.",
  "Come quickly, Lord Christ. Bring the light of truth to the world and show us the path to follow.",
  "Lord, you are Emmanuel. You choose to live among the lowly and share their lives.",
  "Come quickly, Lord Christ. Comfort those who suffer alone.",
  "Lord, you are the King of Peace, the cornerstone who unites all peoples.",
  "Come quickly, Lord Christ. Restore unity and harmony to divided nations and broken families."
];
const christmasResponse = "Christ is born for us today. He is our Saviour and our King. Come, let us adore him!";
const petition = "Lord Christ, we praise you and thank you. Hear our prayer.";
const christmasLitany = [
  "Christ is the true light come into the world. Like the radiant sun he warms our cold hearts and lights our way. Let us sing to Christ with joy. You are the Saviour of all peoples, the King of the universe.",
  christmasResponse,
  "Christ was alive yesterday, is alive today and lives for ever. His light shines among us and guides the lost sheep home to the fold of eternal life.",
  christmasResponse,
  "Christ is beside us, within our hearts and among us. He kindles a flame of love, warming a cold world with the warmth of the Father.",
  christmasResponse,
  "Lord Christ, you took on our human frailty and shared our joys and sorrows. Be the strength of the weak and the comfort of those who suffer.",
  petition,
  "Lord Christ, born into poverty, you treated others with gentleness. Have mercy on those in need. Give them food, clothing and a secure home.",
  petition,
  "Lord Christ, eternal Word, your birth brought the good news of salvation. Watch over us always and keep our hope of eternal life alive.",
  petition,
  "Lord Christ, King of Peace, you sent angels to proclaim peace to us. Let peace reign in our country, our communities and our families.",
  petition,
  "Lord Christ, you became human and shared the brevity and hardships of our lives. Grant that we may live our short years in peace and enter your everlasting kingdom.",
  petition
];
const doxology = "You live and reign with the Father and the Holy Spirit, one God, for ever and ever.";
const englishDays = [
  [
    "The Messiah, Wisdom of the Lord", "Proverbs 8:22–31",
    "The Messiah, Christ, is the Wisdom of God Most High. He is the Word who comes from God, the second Person of the Trinity, through whom God created all things. In the liturgy we call out to him directly, “O Wisdom!” (O Sapientia).",
    "Lord Christ, Wisdom of God Most High, you created all things in beauty. With strength and gentleness you set them in order, yet in our foolishness we often disturb that order. Come and teach us the way of wisdom. Show us how to use well all that you give us. " + doxology
  ],
  [
    "The Messiah, Shepherd of His People", "Micah 7:14–20",
    "In the Old Testament the Lord led Israel out of slavery in Egypt into freedom. In the wilderness he cared for them as a shepherd tends his flock. So they called him the leader and shepherd of his chosen people (see Psalm 22). The Church invites us to call upon the Lord (O Adonai), who still leads and cares for us, his new people, as our shepherd.",
    "Almighty Lord, ruler of the house of Israel and shepherd of your people, with a mighty hand you freed them from oppression. You led them through the wilderness to live in freedom in the promised land. In baptism we became the flock of your pasture. You sent your Son as our Good Shepherd to lead us to the pastures of eternal life, our heavenly home. We thank you and praise you. Through Christ your Son, call back the many sheep who have gone astray. May they hear the Good Shepherd’s voice, enter his fold, the family of the Church, and live together in faith, hope and love. May we one day enter heaven together and share eternal joy. We ask this through Christ our Lord."
  ],
  [
    "The Messiah, Root of Jesse", "Isaiah 11:1–10",
    "Isaiah foretold that the long-awaited Messiah would spring from the house of Jesse (Isaiah 11:1). Jesse was David’s father, so the Root of Jesse would be a descendant of David. During his ministry people called Jesus the Son of David. Israel had flourished under David, and later generations longed for a powerful king to restore his kingdom. That longing grew especially strong under Roman occupation. When Jesus came, people placed their hopes in him. As Israel longed for deliverance, so the liturgy teaches us to call upon the Root of Jesse (O Radix Jesse), the Son of David. We ask him to free us in body and spirit so that we may live our faith and serve the one true God.",
    "Lord Christ, Son of David, Saviour awaited by Israel, you were born in Bethlehem at the time you chose. Many did not receive you. You came to your own and they did not know you. Your chosen disciples welcomed you, followed you and carried your Gospel to other nations, who became God’s new people. We thank you and praise you. Countless people have yet to receive your Gospel. Come and call more apostles to proclaim it everywhere, that all peoples may welcome you as their one Saviour. You are one God with the Father and the Holy Spirit."
  ],
  [
    "The Messiah, Key of David", "Isaiah 22:1–23",
    "Isaiah foretold that God would entrust the key of David to his chosen servant, the king (Isaiah 22:22). The New Testament identifies Christ as the holder of this key (see Revelation 1:18 and 3:17). Keys signify authority. Jesus entrusted the keys of the kingdom of heaven to Peter (Matthew 16:19). In calling the coming Saviour “O Key of David” (O Clavis David), the Church proclaims Jesus as the mighty king who came to establish his spiritual kingdom, the Church.",
    "Lord Christ, you came to save all peoples. Through the cross, the key to eternal life, you opened the gates of heaven to us. We thank you and praise you. Many remain prisoners of money, ambition, vanity, superstition and excess. With your mighty key open their prison doors and lead them to your eternal kingdom. " + doxology + " Amen."
  ],
  [
    "The Messiah, Rising Sun", "Luke 1:68–79",
    "Luke calls the Messiah the dawn from on high (Oriens ex alto) that shines upon us (Luke 1:78). This fulfils Isaiah’s prophecy that the people walking in darkness have seen a great light, and light has shone on those living in deep shadow (Isaiah 9:1). The Messiah is the radiance of the Father, bringing true light into a dark world. In the liturgy we call him “O Rising Sun” (O Oriens). He comes to drive away the darkness and light up our world.",
    "Lord Jesus Christ, rising sun of the east, you bring us light and warmth. We thank you and praise you. Drive the darkness from our society and warm hearts that have grown cold. Sun of justice, show your power among us. Reveal your truth and uphold justice, that we may deal honestly and fairly with one another and all may live in peace and well-being. Hear our cry. " + doxology
  ],
  [
    "The Messiah, King of All Nations", "Isaiah 32:1–8",
    "The Old Testament, especially the Psalms, often calls God king. The Lord reigns over all nations, and earthly rulers represent him. Genesis 49:10 foretells the reign of the Messiah over the nations. Micah foretells that Israel’s ruler will be born in Bethlehem (Micah 5:1–3). The visit of the Magi from distant lands at Jesus’ birth already reveals the reach of his kingship. His kingdom is not of this world (John 18:36), and no border limits his reign. He is called King of kings and Lord of lords (Revelation 19).",
    "Lord Jesus Christ, Messiah foretold by the prophets, you were born in Bethlehem, anointed by the Holy Spirit and enthroned as king. By your sacrifice on the cross you freed us from evil and established your holy Church, a kingdom of truth and life, justice, love and peace. In it all may live in freedom and joy. We thank you and praise you. Darkness and superstition still hold many hearts captive. Come quickly to set them free. May your kingdom spread and all acknowledge you as King of kings and Lord of lords. You are God and reign for ever and ever."
  ],
  [
    "The Messiah, Emmanuel", "Isaiah 7:1–16",
    "The prophets foretold that the Messiah would be called Emmanuel (Isaiah 7:14 and 8:8–10), meaning “God with us.” The birth of Jesus fulfilled this prophecy (Matthew 1:22–23 and Luke 2:6–11). This Messiah is God’s own Son (Galatians 4:4). He came to live among us, to free us from slavery and make us children of God.",
    "Lord Jesus, Messiah foretold by the prophets and awaited by your people, at last you were born in the little town of Bethlehem. You laid aside the majesty of God Most High and appeared as a helpless baby. You took away our fear so that we could draw near and walk with you through life. We thank you and praise you. Reveal yourself anew in our churches, communities and homes. May everyone draw near and love you. Like the shepherds and the Magi, may we adore you as the Saviour of all peoples and the one Lord of heaven and earth. You are the Son of God and reign for ever and ever."
  ],
  [
    "The Messiah, Prince of Peace", "Isaiah 9:1–6",
    "The Messiah is the light of the world and the Prince of Peace. He brings us warmth and peace. Isaiah’s prophecy (9:5–6) was fulfilled in Jesus Christ (see Matthew 4:15, Luke 2:22 and John 1:4, 7, 9). We call Christmas Eve, December 24, the night of peace because the Prince of Peace comes among us. Jesus came first to reconcile humanity with God, calling us to turn back and draw near to him. He also came to bring harmony among people so that all may live in peace. May this devotion deepen our understanding of Midnight Mass.",
    "Lord Jesus Christ, Prince of Peace, conflicts still trouble so many places in our world. Many people live in turmoil and fear. Today as always we need you to come and bring us true peace and joy. As we celebrate the great feast of your birth, come again into each of our hearts. Through your teaching on peace, dissolve the hatred within us. Help us work together for the common good so that our world may know lasting peace. You are the Lord of peace and reign for ever and ever."
  ],
  [
    "Christmas Day — The Messiah, Son of God", "",
    "Christmas is a great feast, second only to Easter. On this day each priest may celebrate three Masses. The Church encourages us to take part as we are able, so that we may know more deeply that the newborn Messiah is God’s only Son. Besides attending Mass, we can pray quietly before the crib, reading Scripture and contemplating the birth of Jesus. Alongside the figures of the Nativity, a church may place the Paschal candle. It reminds us that Jesus is the true light who came to shine upon the world. His birth also marks the beginning of his Paschal mystery, the journey through life towards his Passion, death and Resurrection.",
    "Lord Christ, you were born a helpless infant, yet we believe you are the almighty Son of God, the eternal King. Today you are the glorious Lord who died and rose again. Hear our heartfelt prayer. " + doxology
  ]
].map(([title, reference, intro, prayer], index) => {
  const lines = (index === 8 ? christmasLitany : adventLitany)
    .map((line, i) => (i % 2 ? "R. " : "V. ") + line);
  lines.push("V. Let us pray. " + prayer);
  if (index !== 3) lines.push(index === 4 ? "All. Amen." : "R. Amen.");
  lines.push("All. Pray the Our Father, Hail Mary and Glory Be once each.");
  return {label: "Day " + (index + 1), head: [title, reference].filter(Boolean), intro, prayerHeading:"Prayer", lines};
});
