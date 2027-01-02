import { Language } from '../types/bingo';

export interface AdminTranslationStrings {
  langName: string;
  langOptions: { code: Language; label: string; flag: string }[];
  common: {
    refresh: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    copy: string;
    copied: string;
    close: string;
    hide: string;
    show: string;
    all: string;
    pending: string;
    approved: string;
    rejected: string;
    approve: string;
    reject: string;
    active: string;
    hidden: string;
    disabled: string;
    search: string;
    birr: string;
    online: string;
    offline: string;
    yesDelete: string;
    cancelShort: string;
    loading: string;
    saving: string;
    syncedToast: string;
    serverConnError: string;
  };
  hub: {
    superAdminTitle: string;
    superAdminSubtitle: string;
    agentTitle: (name: string) => string;
    agentSubtitle: string;
  };
  loginModal: {
    title: string;
    subtitle: string;
    setupTitle: string;
    setupSubtitle: string;
    setupPinOptionalLabel: string;
    setupSubmitBtn: string;
    errSetupShort: string;
    loggedInAsAgent: (name: string) => string;
    loggedInAsSuperAdmin: string;
    goToPanel: string;
    lockAndExit: string;
    quickPinTab: string;
    userPassTab: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    pinLabel: string;
    passwordLabel: string;
    verifyAndSignIn: string;
    verifying: string;
    errEmptyCred: string;
    errEmptyUser: string;
    errInvalidCred: string;
  };
  panelLogin: {
    title: string;
    subtitle: string;
    setupTitle: string;
    setupSubtitle: string;
    setupPinOptionalLabel: string;
    setupSubmitBtn: string;
    errSetupShort: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    passPinLabel: string;
    signInBtn: string;
    verifying: string;
    errEmpty: string;
    errInvalid: string;
  };
  header: {
    agentTitle: (name: string) => string;
    superAdminTitle: string;
    agentAccessBadge: string;
    agentSubtitle: string;
    superAdminSubtitle: string;
    lockTitle: string;
    lockShort: string;
    logout: string;
    selectLanguage: string;
  };
  tabs: {
    overview: string;
    game_control: string;
    banners: string;
    banks: string;
    users: string;
    bonuses: string;
    deposits: string;
    withdrawals: string;
    transactions: string;
    sms_webhook: string;
    render_cloud: string;
    broadcast: string;
    agents: string;
    settings: string;
  };
  overview: {
    pgDisconnected: (err: string) => string;
    pgMissingUrl: string;
    pgWarningDesc: string;
    fixRenderDbBtn: string;
    botDisconnected: string;
    botWarningDesc: string;
    connectBotBtn: string;
    onlinePlayersTitle: (count: number) => string;
    onlinePlayersSub: string;
    viewAllInUsers: string;
    noOnlinePlayers: string;
    joinedAt: string;
    lastSeenAt: string;
    hoursUnit: string;
    minsUnit: string;
    secsUnit: string;
    gameFast: string;
    gameRegular: string;
    gameKeno: string;
    gameRamino: string;
    gameHome: string;
    totalUsers: string;
    totalProfit: string;
    totalDeposits: string;
    totalWithdrawals: string;
    pendingCount: (n: number) => string;
    revenueTrendTitle: string;
    revenueTrendSub: string;
    net30Days: string;
    avgPerDay: string;
    chartNetRevenue: string;
    chartDeposits: string;
    chartWithdrawals: string;
    chartNoData: string;
    recentGamesTitle: string;
    liveRoomsLink: string;
    noRecentGames: string;
    gameWord: string;
    roomWord: string;
    winnerLabel: string;
    cartelaWord: string;
    ballsWord: string;
    agentStatusTitle: string;
    activeStatusBadge: string;
    agentNetBalance: string;
    agentTotalDeposits: string;
    agentTotalWithdrawals: string;
    todayLabel: string;
    approvedShort: string;
    rejectedShort: string;
    myBanksCount: string;
    addBankBtn: string;
    agentPlayerLinkLabel: string;
    agentPlayerLinkHint: string;
    agentChartSub: string;
  };
  gameControl: {
    visibilityTitle: string;
    visibilitySub: string;
    frontAdsLabel: (on: boolean) => string;
    visibleBadge: string;
    hiddenBadge: string;
    hideBtn: string;
    showBtn: string;
    fastSub: string;
    regularSub: (count: number) => string;
    kenoSub: (count: number) => string;
    raminoSub: (count: number) => string;
    kenoTitle: string;
    kenoDesc: string;
    kenoPaused: string;
    kenoLive: string;
    kenoActivePlayers: string;
    kenoTotalTickets: string;
    kenoTotalWagered: string;
    kenoTotalPaid: string;
    resumeBtn: string;
    pauseBtn: string;
    resetRoundBtn: string;
    raminoTitle: string;
    raminoDesc: string;
    raminoOnline: (n: number) => string;
    noRaminoRooms: string;
    hostLabel: string;
    playersLabel: string;
    playingBadge: string;
    waitingBadge: string;
    e2eeVoiceBadge: string;
    forceStartBtn: string;
    resetRoomBtn: string;
    closeRoomBtn: string;
    raminoExportLabel: string;
    fullProjectZip: string;
    liyuTitle: string;
    liyuDesc: string;
    openLiyuBoard: string;
    view16Rules: string;
    roundLabel: string;
    cartelasLabel: string;
    stakeWord: string;
    derashWord: string;
    statusPaused: (b: number) => string;
    statusPlaying: (b: number) => string;
    statusCountdown: (s: number) => string;
    statusEnded: (w: number) => string;
    statusReady: string;
    stakeInputLabel: string;
    prizeInputLabel: string;
    minutesInputLabel: string;
    selectRuleLabel: string;
    rulePrefix: string;
    patternsSectionLabel: string;
    selectedRuleLabel: string;
    showLess: string;
    showMore: string;
    codesLabel: string;
    saveRoundSettingsBtn: string;
    startTimerBtn: (mins: string) => string;
    startNewGameNowBtn: string;
    fastRoomsTitle: string;
    playersCardsLabel: string;
    prizePoolLabel: string;
    systemProfitLabel: string;
    ballsDrawnLabel: string;
    countdown15sBtn: string;
    playPauseBtn: string;
    speedBlockerLiyu: string;
    speedBlockerFast: (tier: number) => string;
    playBtn: string;
    nextBallBtn: string;
    restartBtn: string;
    cartelaPlaceholderFast: string;
    cartelaPlaceholderReg: string;
    blockCartelaBtn: string;
    boardMsgLabel: string;
    boardMsgPlaceholder: string;
    postBoardMsgBtn: string;
    clearBtn: string;
    activeBoardMsgPrefix: string;
    over20BonusLabel: string;
    setOver20BonusBtn: string;
    manualApprovalTitle: string;
    manualApprovalDesc: string;
    cartelaNumPlaceholder: string;
    approveWinBtn: string;
    pendingClaimsTitle: (n: number) => string;
    pendingClaimsHint: string;
    patternCompleteBadge: string;
    approveAndAwardBtn: string;
    blockedCartelasTitle: (n: number) => string;
    unblockTitle: string;
    approveShort: string;
    statusStarting: (s: number) => string;
  };
  banners: {
    frontAdsTitle: string;
    frontAdsOnDesc: string;
    frontAdsOffDesc: string;
    turnAdsOffBtn: string;
    turnAdsOnBtn: string;
    creatorTitle: string;
    creatorSub: string;
    cancelEditBtn: string;
    badgeLabel: string;
    badgePlaceholder: string;
    colorLabel: string;
    colorEmerald: string;
    colorBlue: string;
    colorAmber: string;
    colorRose: string;
    targetGameLabel: string;
    targetNone: string;
    ctaLabel: string;
    ctaPlaceholder: string;
    titleLabel: string;
    titlePlaceholder: string;
    subtitleLabel: string;
    subtitlePlaceholder: string;
    imageLabel: string;
    imageUrlPlaceholder: string;
    chooseImageBtn: string;
    removeImageBtn: string;
    translationsSummary: string;
    updateBannerBtn: string;
    addBannerBtn: string;
    existingTitle: (n: number) => string;
    noBanners: string;
    activeLabel: string;
    hiddenLabel: string;
  };
  banks: {
    agentNoticeTitle: string;
    agentNoticeDesc: string;
    editTitle: string;
    addOwnTitle: string;
    addTitle: string;
    subtitle: string;
    shortNameLabel: string;
    shortNamePlaceholder: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    accountNumLabel: string;
    accountNumPlaceholder: string;
    holderLabel: string;
    holderPlaceholder: string;
    badgeColorLabel: string;
    saveBankBtn: string;
    addBankBtn: string;
    listTitle: (activeCount: number, totalCount: number) => string;
    agentOwnerBadge: (name: string) => string;
    superAdminOwnerBadge: string;
    bankActiveBadge: string;
    bankHiddenBadge: string;
    holderPrefix: string;
    lockedReadOnly: string;
  };
  users: {
    title: (n: number) => string;
    searchPlaceholder: string;
    onlineNowCount: (n: number) => string;
    recentSeenCount: (n: number) => string;
    showAllBtn: string;
    onlineOnlyBtn: (n: number) => string;
    filterAll: (n: number) => string;
    filterOnline: (n: number) => string;
    filterWithBalance: (n: number) => string;
    filterBlocked: (n: number) => string;
    namePlaceholder: string;
    phonePlaceholder: string;
    startBalPlaceholder: string;
    addUserBtn: string;
    sinceClock: (clock: string) => string;
    durationLabel: (dur: string) => string;
    bonusWord: string;
    referredCountLabel: (n: number) => string;
    referralEarningsLabel: (amt: string) => string;
    codePrefix: string;
    amountPlaceholder: string;
    unblockBtn: string;
    blockBtn: string;
  };
  bonuses: {
    title: string;
    over20Label: string;
    welcomeLabel: string;
    referralLabel: string;
    depositBonusLabel: string;
    bonusOnBtn: string;
    bonusOffBtn: string;
    minDepositLabel: string;
    minWithdrawLabel: string;
    jackpotPoolLabel: string;
    fill1000Btn: string;
    saveChangesBtn: string;
  };
  deposits: {
    title: (n: number) => string;
    webhookOnBtn: string;
    webhookOffBtn: string;
    smsWebhookBtn: string;
    manualWithdrawOn: string;
    autoWithdrawOn: string;
    cashTitle: string;
    cashSub: string;
    selectPlayerLabel: string;
    selectPlayerOption: (n: number) => string;
    cashAmountLabel: string;
    cashNoteLabel: string;
    cashNotePlaceholder: string;
    submitCashBtn: string;
    searchPlaceholder: string;
    emptyList: string;
    cashMethodBadge: string;
    webhookProofBadge: (bank: string, amt: string | number) => string;
    receiptPhotoLabel: string;
    verifyAndApproveBtn: string;
  };
  withdrawals: {
    title: (n: number) => string;
    searchPlaceholder: string;
    emptyList: string;
    accountPrefix: string;
  };
  transactions: {
    title: (n: number) => string;
    subtitle: string;
    agentTitle: (n: number) => string;
    agentSubtitle: string;
    ownerFilterAll: string;
    ownerFilterMain: string;
    agentBadgePrefix: string;
    catDeposit: string;
    catWithdraw: string;
    catTransfer: string;
    catWin: string;
    catBet: string;
    allFilter: (n: number) => string;
    searchPlaceholder: string;
    emptyList: string;
    transferTo: (phone: string) => string;
  };
  smsWebhook: {
    agentTitle: string;
    superTitle: string;
    statusOn: string;
    statusOff: string;
    agentSub: string;
    superOnSub: string;
    superOffSub: string;
    turnOffBtn: string;
    turnOnBtn: string;
    syncLogsBtn: string;
    targetUrlLabel: string;
    targetUrlHelp: string;
    secretLabel: string;
    secretHelp: string;
    setupGuideTitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    testTitle: string;
    testSub: string;
    senderLabel: string;
    smsTextLabel: string;
    smsTextPlaceholder: string;
    testingBtn: string;
    runTestBtn: string;
    unclaimedTitle: (n: number) => string;
    unclaimedSub: string;
    matchingPendingBadge: (name: string, phone: string) => string;
    selectPlayerOpt: string;
    phonePlaceholder: string;
    verifyingBtn: string;
    verifyAndApproveDepositBtn: string;
    verifyAndCreditBtn: string;
    recentLogsTitle: (n: number) => string;
    filterUnclaimed: string;
    filterVerified: string;
    searchPlaceholder: string;
    receiptsCount: (n: number) => string;
    noLogsYet: string;
    noFilteredLogs: string;
    playerLabel: string;
    matchDepositVerifyBtn: string;
    verifyCreditBtn: string;
  };
  renderCloud: {
    title: string;
    subtitle: string;
    openDashboardBtn: string;
    connectedAccount: string;
    serviceName: string;
    pgDbLabel: string;
    pgConnected: (n: number) => string;
    pgConnecting: string;
    pgMissing: string;
    backupWalletsBtn: string;
    restoreBackupBtn: string;
    deployHookTitle: string;
    deployHookSub: string;
    hookReady: string;
    hookNotConnected: string;
    saveHookBtn: string;
    triggerDeployBtn: string;
    deployingBtn: string;
    buildStartTitle: string;
    envVarsTitle: string;
    copyAllEnvBtn: string;
    gitPushTitle: string;
    gitPushSub: string;
    gitRepoLabel: string;
    gitPatLabel: string;
    gitPushBtn: string;
    gitPushingBtn: string;
    downloadFullZipBtn: string;
    guideTitle: string;
    guideSteps: string[];
  };
  broadcast: {
    autoTitle: string;
    autoSub: string;
    onLabel: string;
    offLabel: string;
    formTitle: string;
    formSub: string;
    targetLabel: string;
    targetAll: string;
    targetSpecific: string;
    targetChannel: string;
    deliveryLabel: string;
    deliveryTelegramOnly: string;
    deliveryBoth: string;
    specificUserLabel: string;
    specificUserPlaceholder: string;
    channelLabel: string;
    channelTip: string;
    addImageLabel: string;
    imageUrlPlaceholder: string;
    pickImageBtn: string;
    previewLabel: string;
    titleOptionalLabel: string;
    titleOptionalPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendingBtn: string;
    sendPhotoPostBtn: string;
    sendBroadcastBtn: string;
  };
  agents: {
    securityTitle: string;
    securityDesc: string;
    webUrlTitle: string;
    currentUrlLabel: string;
    liveUrlLabel: string;
    webUrlHint: string;
    createTitle: string;
    displayNameLabel: string;
    displayNamePlaceholder: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    pinLabel: string;
    pinPlaceholder: string;
    allowedPermsLabel: string;
    permDeposits: string;
    permWithdrawals: string;
    permBanks: string;
    permWebhook: string;
    permUsers: string;
    permGames: string;
    permBroadcast: string;
    permBanners: string;
    creatingBtn: string;
    createAgentBtn: string;
    listTitle: (n: number) => string;
    emptyAgents: string;
    pinActiveBadge: string;
    lastLoginPrefix: string;
    copyLinkBtn: string;
    disableBtn: string;
    enableBtn: string;
    newPassPlaceholder: string;
    newPinPlaceholder: string;
    saveEditBtn: string;
    shortPermDeposits: string;
    shortPermWithdrawals: string;
    shortPermBanks: string;
    shortPermWebhook: string;
    shortPermUsers: string;
    shortPermGames: string;
    shortPermBroadcast: string;
    shortPermBanners: string;
  };
  settings: {
    tgBotTitle: string;
    tgConnected: (bot: string) => string;
    tgNotConnected: string;
    tgStatusPrefix: string;
    connectBotBtn: string;
    disconnectBotBtn: string;
    securityTitle: string;
    securitySub: string;
    currentCredLabel: string;
    newUsernameLabel: string;
    newUsernamePlaceholder: string;
    newPasswordLabel: string;
    newPinLabel: string;
    changeCredBtn: string;
    renderCronTitle: string;
    renderCronSub: string;
    connectedReadyBadge: string;
    renderUrlLabel: string;
    pingingBtn: string;
    testPingBtn: string;
    cronGuideTitle: string;
    cronUrlLabel: string;
    copyUrlBtn: string;
    cronDesc: string;
    ghActionsTitle: string;
    ghActionsDesc: string;
  };
}

const LANG_OPTIONS: { code: Language; label: string; flag: string }[] = [
  { code: 'am', label: 'አማርኛ', flag: '🇪🇹' },
  { code: 'ti', label: 'ትግርኛ', flag: '🇪🇷' },
  { code: 'om', label: 'Afaan Oromoo', flag: '🇪🇹' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
];

export const ADMIN_TRANSLATIONS: Record<Language, AdminTranslationStrings> = {
  am: {
    langName: 'አማርኛ',
    langOptions: LANG_OPTIONS,
    common: {
      refresh: 'አድስ',
      save: 'አስቀምጥ',
      cancel: 'ተው',
      delete: 'ሰርዝ',
      edit: 'አስተካክል',
      copy: 'ኮፒ',
      copied: 'ኮፒ ሆኗል',
      close: 'ዝጋ',
      hide: 'ደብቅ',
      show: 'አሳይ',
      all: 'ሁሉም',
      pending: 'በመጠባበቅ ላይ',
      approved: 'የጸደቀ',
      rejected: 'ውድቅ የተደረገ',
      approve: 'አጽድቅ (Approve)',
      reject: 'ውድቅ አድርግ (Reject)',
      active: 'ንቁ (Active)',
      hidden: 'የተደበቀ',
      disabled: 'የታገደ',
      search: 'ፈልግ...',
      birr: 'ብር',
      online: 'Online',
      offline: 'Offline',
      yesDelete: 'አዎ ሰርዝ',
      cancelShort: 'ተው',
      loading: 'በመጫን ላይ...',
      saving: 'በማስቀመጥ ላይ...',
      syncedToast: '✓ ከሰርቨር ጋር ታድሷል (Synced)!',
      serverConnError: '❌ ከሰርቨር ጋር መገናኘት አልተቻለም።',
    },
    hub: {
      superAdminTitle: 'ዋና የአድሚን ማዕከል',
      superAdminSubtitle: 'ባንኮች፣ ተጠቃሚዎች፣ ማስታወቂያዎች፣ የገንዘብ እንቅስቃሴ እና የጨዋታ ቁጥጥር በዚህ ማዕከል ይተዳደራሉ።',
      agentTitle: (name) => `የኤጀንት አድሚን ፓነል — ${name}`,
      agentSubtitle: 'የተፈቀዱ ስራዎች ብቻ — ዋና ሴኪዩሪቲ እና የሲስተም ቅንብሮች የተቆለፉ ናቸው።',
    },
    loginModal: {
      title: 'የአድሚን እና ኤጀንት መግቢያ',
      subtitle: 'ዋና አድሚን ወይም የተፈቀደ ኤጀንት ዳሽቦርድ መዳረሻ',
      setupTitle: 'የመጀመሪያ ዋና አድሚን ማዋቀሪያ',
      setupSubtitle: 'ከመጀመርዎ በፊት የራስዎን መለያ ስም፣ የይለፍ ቃል እና ፈጣን PIN ያዘጋጁ።',
      setupPinOptionalLabel: 'ፈጣን PIN (አማራጭ — ቢያንስ 4 አሃዝ)፦',
      setupSubmitBtn: 'ዋና አድሚን አዋቅርና ግባ',
      errSetupShort: 'መለያ ስም ቢያንስ 3 ፊደላት እና የይለፍ ቃል ቢያንስ 4 ቁምፊ መሆን አለበት!',
      loggedInAsAgent: (name) => `እንደ ኤጀንት (${name}) ገብተዋል!`,
      loggedInAsSuperAdmin: 'በአሁኑ ሰዓት እንደ ዋና አድሚን ገብተዋል!',
      goToPanel: 'ወደ አድሚን ፓነል ሂድ ➔',
      lockAndExit: 'ቆልፈህ ውጣ',
      quickPinTab: 'ፈጣን PIN',
      userPassTab: 'Username & Password',
      usernameLabel: 'መለያ ስም፦',
      usernamePlaceholder: 'መለያ ስም ያስገቡ',
      pinLabel: 'የአድሚን ሚስጥር PIN፦',
      passwordLabel: 'የይለፍ ቃል፦',
      verifyAndSignIn: 'አረጋግጥ እና ግባ',
      verifying: 'በማረጋገጥ ላይ...',
      errEmptyCred: 'እባክዎ የአድሚን PIN ወይም የይለፍ ቃል ያስገቡ!',
      errEmptyUser: 'እባክዎ መለያ ስም ያስገቡ!',
      errInvalidCred: 'የተሳሳተ የአድሚን መለያ፣ PIN ወይም የይለፍ ቃል!',
    },
    panelLogin: {
      title: 'የቁጥጥር ፓነል መግቢያ (Admin Login)',
      subtitle: 'ወደ Sun Bingo የቁጥጥር ዳሽቦርድ ለመግባት Username እና Password ወይም PIN ያስገቡ።',
      setupTitle: 'የመጀመሪያ ዋና አድሚን ማዋቀሪያ (First-Time Setup)',
      setupSubtitle: 'የዋና አድሚን መለያ ገና አልተዘጋጀም። እባክዎ የራስዎን Username እና Password ያዘጋጁ።',
      setupPinOptionalLabel: 'ፈጣን PIN (አማራጭ — ቢያንስ 4 አሃዝ)፦',
      setupSubmitBtn: 'ዋና አድሚን አዋቅርና ግባ',
      errSetupShort: 'Username ቢያንስ 3 ፊደላት እና Password ቢያንስ 4 ቁምፊ መሆን አለበት!',
      usernameLabel: 'መለያ ስም (Username)፦',
      usernamePlaceholder: 'መለያ ስም ያስገቡ',
      passPinLabel: 'የይለፍ ቃል / PIN (Password / PIN)፦',
      signInBtn: 'ወደ ቁጥጥር ዳሽቦርድ ግባ (Sign In)',
      verifying: 'በማረጋገጥ ላይ...',
      errEmpty: 'እባክዎ መለያ ስም እና የይለፍ ቃል / PIN ያስገቡ!',
      errInvalid: 'የተሳሳተ መለያ ስም፣ የይለፍ ቃል ወይም PIN!',
    },
    header: {
      agentTitle: (name) => `🛡️ ኤጀንት አድሚን — ${name}`,
      superAdminTitle: 'SUN GAMES የአድሚን መቆጣጠሪያ ማዕከል',
      agentAccessBadge: 'የኤጀንት መዳረሻ',
      agentSubtitle: 'የተፈቀዱ ስራዎች ብቻ — ዋና ሴኪዩሪቲ እና የሲስተም ቅንብሮች የተቆለፉ ናቸው',
      superAdminSubtitle: 'Fast Bingo • ልዩ ቢንጎ • Keno • ራሚኖ',
      lockTitle: 'አድሚን ቆልፍ',
      lockShort: 'ቆልፍ',
      logout: 'ውጣ',
      selectLanguage: 'ቋንቋ ምረጥ',
    },
    tabs: {
      overview: 'አጠቃላይ (Overview)',
      game_control: 'የጨዋታ ቁጥጥር',
      banners: 'ማስታወቂያዎች',
      banks: 'ባንኮች (Add Bank)',
      users: 'ተጫዋቾች (Users)',
      bonuses: 'ቦነስ እና ገደቦች',
      deposits: 'ገቢዎች (Deposits)',
      withdrawals: 'ወጪዎች (Withdrawals)',
      transactions: 'የግብይት ታሪክ',
      sms_webhook: '📱 SMS Webhook',
      render_cloud: '🚀 Render ክላውድ',
      broadcast: 'መልዕክት መላኪያ',
      agents: '👥 ኤጀንቶች',
      settings: 'ቅንብሮች (Settings)',
    },
    overview: {
      pgDisconnected: (err) => `⚠️ የPostgreSQL ዳታቤዝ መገናኘት አልቻለም (${err})`,
      pgMissingUrl: '⚠️ PostgreSQL DATABASE_URL አልተገኘም',
      pgWarningDesc:
        'ዳታቤዝ ካልተገናኘ የገቢ/ወጪ ጥያቄዎች፣ ዋሌቶች እና Telegram Bot በDeploy/Restart ጊዜ ይጠፋሉ። በRender Environment ውስጥ ትክክለኛ DATABASE_URL ያዘምኑ።',
      fixRenderDbBtn: '🚀 Render / DB አስተካክል',
      botDisconnected: '🤖 የTelegram Bot ተቋርጧል (0 Active Bots)',
      botWarningDesc:
        'ከTelegram Bot የሚላኩ ገቢ እና ወጪ ጥያቄዎች ወደ Admin እንዲደርሱ በSettings ውስጥ Bot Token ያገናኙ።',
      connectBotBtn: '⚙️ Bot አገናኝ',
      onlinePlayersTitle: (n) => `አሁን Online ያሉ ተጫዋቾች (${n})`,
      onlinePlayersSub: 'ማን Online እንዳለ፣ ከስንት ሰዓት ጀምሮ እንደነበር እና የቆይታ ጊዜው',
      viewAllInUsers: 'ሁሉንም በተጫዋቾች ይዩ →',
      noOnlinePlayers: 'ለጊዜው የተመዘገበ Online ተጫዋች የለም።',
      joinedAt: 'የገባበት ሰዓት፦',
      lastSeenAt: 'መጨረሻ የታየበት፦',
      hoursUnit: 'ሰዓት',
      minsUnit: 'ደቂቃ',
      secsUnit: 'ሰከንድ',
      gameFast: '⚡ Fast Bingo',
      gameRegular: '✨ ልዩ ቢንጎ',
      gameKeno: '🎰 Fast Keno',
      gameRamino: '🃏 ራሚኖ',
      gameHome: '🏠 ዋና ገጽ',
      totalUsers: 'ጠቅላላ ተጫዋቾች (Total Users)',
      totalProfit: 'ጠቅላላ የሲስተም ትርፍ (System Profit)',
      totalDeposits: 'ጠቅላላ የጸደቁ ገቢዎች (Approved Deposits)',
      totalWithdrawals: 'ጠቅላላ የጸደቁ ወጪዎች (Approved Withdrawals)',
      pendingCount: (n) => `${n} በመጠባበቅ ላይ`,
      revenueTrendTitle: 'የ 30 ቀናት የቀን ገቢ እና የትርፍ እንቅስቃሴ',
      revenueTrendSub: 'ባለፉት 30 ቀናት በግብይት ታሪክ ላይ የተመሰረተ የቀን ገቢ፣ ተቀማጭ እና ወጪ',
      net30Days: '30 ቀናት የተጣራ ትርፍ፦',
      avgPerDay: 'የቀን አማካይ፦',
      chartNetRevenue: 'የተጣራ ገቢ (Net)',
      chartDeposits: 'ተቀማጭ (Deposits)',
      chartWithdrawals: 'ወጪ (Withdrawals)',
      chartNoData: 'ምንም የገቢ ዳታ የለም',
      recentGamesTitle: 'የቅርብ ጊዜ ጨዋታዎች',
      liveRoomsLink: 'ቀጥታ ክፍሎች →',
      noRecentGames: 'ገና የተጠናቀቀ ጨዋታ የለም።',
      gameWord: 'ጨዋታ #',
      roomWord: 'ክፍል',
      winnerLabel: 'አሸናፊ፦',
      cartelaWord: 'ካርቴላ #',
      ballsWord: 'ኳሶች',
      agentStatusTitle: 'የኤጀንት የራሱ ስታተስ እና የገቢ/ወጪ ማጠቃለያ',
      activeStatusBadge: 'ንቁ ኤጀንት',
      agentNetBalance: 'የእርስዎ የተጣራ ቀሪ ሂሳብ (Net)',
      agentTotalDeposits: 'የእርስዎ የጸደቁ ገቢዎች',
      agentTotalWithdrawals: 'የእርስዎ የጸደቁ ወጪዎች',
      todayLabel: 'ዛሬ',
      approvedShort: 'የጸደቁ',
      rejectedShort: 'ውድቅ',
      myBanksCount: 'የእርስዎ ባንኮች',
      addBankBtn: 'ባንክ ያስተዳድሩ',
      agentPlayerLinkLabel: 'ለተጫዋቾች የሚሰጡት የእርስዎ ሊንክ (የእርስዎ ባንክ ቀድሞ ይታያል)፦',
      agentPlayerLinkHint: 'ተጫዋቾች በዚህ ሊንክ ሲገቡ የእርስዎ ባንክ መጀመሪያ ይታያል፤ ገቢና ወጪያቸውም ወደ እርስዎ ዳሽቦርድ ይመጣል።',
      agentChartSub: 'ባለፉት 30 ቀናት በእርስዎ ኤጀንት ግብይቶች ላይ የተመሰረተ የገቢና ወጪ እንቅስቃሴ',
    },
    gameControl: {
      visibilityTitle: '👁️ የጨዋታዎች ማሳያ / መደበቂያ (Game Visibility)',
      visibilitySub:
        'ለማስተካከል የፈለጉትን ጨዋታ ከተጫዋቾች ዋና ገጽ ላይ መደበቅ ወይም መልሶ ማሳየት ይችላሉ።',
      frontAdsLabel: (on) => `የፊት Ads: ${on ? 'ON (ይታያል)' : 'OFF (ጠፍቷል)'}`,
      visibleBadge: 'ይታያል',
      hiddenBadge: 'ተደብቋል',
      hideBtn: 'ደብቅ',
      showBtn: 'አሳይ',
      fastSub: '10 / 20 / 50 / 100 Br',
      regularSub: (c) => `መደብ፣ ደራሽ እና ${c} ሕጎች`,
      kenoSub: (c) => `${c} ተጫዋች`,
      raminoSub: (c) => `${c} የግል ክፍሎች`,
      kenoTitle: '🎱 የ Keno (ፈጣን ኬኖ) መቆጣጠሪያ',
      kenoDesc: 'የኬኖ ዙር ፍጥነት፣ ሰዓት እና ማቆሚያ/መቀጠያ እዚህ ይቆጣጠሩ።',
      kenoPaused: '⏸️ ቆሟል (PAUSED)',
      kenoLive: '▶️ በመስራት ላይ (LIVE)',
      kenoActivePlayers: 'ንቁ ተጫዋቾች',
      kenoTotalTickets: 'ጠቅላላ ትኬቶች',
      kenoTotalWagered: 'የተወራረደ ብር',
      kenoTotalPaid: 'የተከፈለ ሽልማት',
      resumeBtn: 'ቀጥል (Resume)',
      pauseBtn: 'አቁም (Pause)',
      resetRoundBtn: 'አዲስ ዙር ጀምር (Reset)',
      raminoTitle: '♠️ ራሚኖ — የግል ክፍሎች እና ድምፅ ክትትል',
      raminoDesc: 'የግል ክፍሎችን መጀመር፣ መዝጋት ወይም Reset ማድረግ ይችላሉ።',
      raminoOnline: (n) => `🟢 ${n} ተጫዋቾች በመስመር ላይ`,
      noRaminoRooms: 'በአሁኑ ጊዜ የተከፈተ Private Room የለም — ተጫዋቾች ሲከፍቱ እዚህ ይታያሉ።',
      hostLabel: 'መሪ፦',
      playersLabel: 'ተጫዋቾች',
      playingBadge: 'በመጫወት ላይ',
      waitingBadge: 'በመጠባበቅ ላይ',
      e2eeVoiceBadge: '🔒 E2EE የማይጠለፍ ድምፅ',
      forceStartBtn: 'አስጀምር (Force Start)',
      resetRoomBtn: 'ክፍል Reset',
      closeRoomBtn: 'ክፍል ዝጋ',
      raminoExportLabel: '📦 የራሚኖ ሙሉ ፋይል (ለሌላ Render / GitHub / VPS መጫኛ)፦',
      fullProjectZip: 'ሙሉ ፕሮጀክት ZIP (.zip)',
      liyuTitle: '👑 የልዩ ቢንጎ መደብ፣ ደራሽ እና ደቂቃ መወሰኛ',
      liyuDesc: 'የመደብ መጠን፣ ደራሽ እና ጨዋታው የሚጀምርበትን ደቂቃ እዚህ በመጻፍ ይወስኑ።',
      openLiyuBoard: 'የልዩ ቢንጎ ቦርድ ክፈት',
      view16Rules: 'የጨዋታ ሕጎች እይ',
      roundLabel: 'ዙር #',
      cartelasLabel: 'ካርቴላዎች፦',
      stakeWord: 'መደብ',
      derashWord: 'ደራሽ',
      statusPaused: (b) => `⏸️ ቆሟል (${b}/75)`,
      statusPlaying: (b) => `🟢 በመጫወት ላይ (${b}/75)`,
      statusCountdown: (s) => `⏱️ ቆጣሪ (${s}s)`,
      statusEnded: (w) => `🏁 ዙሩ አልቋል (${w} አሸናፊ)`,
      statusReady: '⚪ ዝግጁ (አዲስ ዙር)',
      stakeInputLabel: '💵 የመደብ መጠን (ETB)፦',
      prizeInputLabel: '🏆 የደራሽ መጠን (ETB)፦',
      minutesInputLabel: '⏱️ የጨዋታ ደቂቃ (Minutes)፦',
      selectRuleLabel: '🎲 የጨዋታ ሕግ ምረጥ፦',
      rulePrefix: 'ሕግ #',
      patternsSectionLabel: 'በAdmin የሚመረጡ የቢንጎ ሕጎችና አደራደሮች፦',
      selectedRuleLabel: 'የተመረጠው ሕግ፦',
      showLess: '(ያሳንስ)',
      showMore: '(ሁሉን አሳይ)',
      codesLabel: 'ኮዶች፦',
      saveRoundSettingsBtn: '💾 መደብ፣ ደራሽ እና ደቂቃ አስቀምጥ',
      startTimerBtn: (mins) => `⏱️ በ ${mins} ደቂቃ ቆጣሪ ጀምር`,
      startNewGameNowBtn: '🚀 አዲስ ጨዋታ አሁን ጀምር',
      fastRoomsTitle: '⚡ Fast Bingo የቀጥታ ክፍሎች (10 / 20 / 50 / 100 Br)',
      playersCardsLabel: 'ተጫዋቾች / ካርቴላዎች፦',
      prizePoolLabel: 'ደራሽ (Pot)፦',
      systemProfitLabel: 'የሲስተም ትርፍ፦',
      ballsDrawnLabel: 'የተጠሩ ኳሶች፦',
      countdown15sBtn: '⚡ 15s ቆጣሪ',
      playPauseBtn: 'ጀምር / አቁም',
      speedBlockerLiyu: 'የልዩ ቢንጎ ኳስ ፍጥነት እና ካርቴላ ማገጃ',
      speedBlockerFast: (tier) => `የኳስ ፍጥነት እና ካርቴላ ማገጃ (Room ${tier} Br)`,
      playBtn: 'ጀምር',
      nextBallBtn: 'ቀጣይ ኳስ',
      restartBtn: 'እንደገና ጀምር',
      cartelaPlaceholderFast: 'የካርቴላ ቁጥር (1 - 500)',
      cartelaPlaceholderReg: 'የካርቴላ ቁጥር',
      blockCartelaBtn: 'ካርቴላ አግድ',
      boardMsgLabel: '📢 በጨዋታ ቦርዱ (Show More) ላይ ለተጫዋቾች የሚታይ መልእክት ፃፍ፦',
      boardMsgPlaceholder: 'ለምሳሌ፦ እንኳን ደህና መጡ! ዛሬ ልዩ ቦነስ አለ...',
      postBoardMsgBtn: 'መልእክት ለጥፍ',
      clearBtn: 'አጥፋ',
      activeBoardMsgPrefix: '✅ አሁን በ Show More ላይ የሚታይ መልእክት፦',
      over20BonusLabel: '🎁 ከ 20 ካርቴላ በላይ ለሚይዙ የሚሰጥ ነፃ ቦነስ ካርቴላ ብዛት (0 – 30)፦',
      setOver20BonusBtn: 'ቦነስ ካርቴላ ብዛት ወስን',
      manualApprovalTitle: 'የአድሚን ቢንጎ ማረጋገጫና ሽልማት ማጽደቂያ',
      manualApprovalDesc:
        'ተጫዋች የተሟላ ቢንጎ ሰርቶ ካለ፣ የካርቴላውን ቁጥር አስገብተው አሸናፊ እንዲሆን ማጽደቅ ይችላሉ፦',
      cartelaNumPlaceholder: 'የካርቴላ ቁጥር (ምሳሌ 12)...',
      approveWinBtn: '🏆 ቢንጎ አጽድቅና ሸልም',
      pendingClaimsTitle: (n) => `📋 በአድሚን ማረጋገጫ ላይ ያሉ ቢንጎዎች (${n})`,
      pendingClaimsHint: 'እባክዎ አረጋግጠው ያጽድቁ',
      patternCompleteBadge: 'ቅጡ ተሟልቷል',
      approveAndAwardBtn: '✅ አጽድቅና ሸልም',
      blockedCartelasTitle: (n) => `የታገዱ ካርቴላዎች (${n})፦`,
      unblockTitle: 'ከእገዳ ነፃ አውጣ',
      approveShort: 'አጽድቅ',
      statusStarting: (s) => `በመጀመር ላይ (${s}s)`,
    },
    banners: {
      frontAdsTitle: 'የፊት ገጽ ማስታወቂያ (Front Page Ads)',
      frontAdsOnDesc: 'አሁን እፊት ገጽ ላይ ያለው ማስታወቂያ ለተጫዋቾች ይታያል። ለማጥፋት OFF የሚለውን ይጫኑ።',
      frontAdsOffDesc: 'አሁን እፊት ገጽ ላይ ያለው ማስታወቂያ ሙሉ በሙሉ ጠፍቷል (ተደብቋል)።',
      turnAdsOffBtn: '🚫 Ads OFF አድርግ (ደብቅ)',
      turnAdsOnBtn: '👁️ Ads ON አድርግ (አሳይ)',
      creatorTitle: 'የዋና ገጽ ማስታወቂያዎች እና ምስሎች (Banners & Ads)',
      creatorSub: 'በዋና ገጽ ላይ የሚታዩትን ማስታወቂያዎች ጽሑፍ ይፃፉ ወይም ምስል ይምረጡ።',
      cancelEditBtn: '✕ ማስተካከያውን ተው',
      badgeLabel: '🏷️ የላይኛው አጭር መለያ (Badge)፦',
      badgePlaceholder: 'ለምሳሌ፦ SUN GAMES ልዩ ማስታወቂያ',
      colorLabel: '🎨 የካርዱ ቀለም፦',
      colorEmerald: 'አረንጓዴ (Emerald)',
      colorBlue: 'ሰማያዊ (Blue)',
      colorAmber: 'ወርቃማ (Gold)',
      colorRose: 'ቀይ / ሮዝ (Rose)',
      targetGameLabel: '🎮 ሲነካ የሚከፍተው ጨዋታ፦',
      targetNone: 'ማስታወቂያ ብቻ (No Redirect)',
      ctaLabel: '🔘 የአዝራር ጽሑፍ (CTA)፦',
      ctaPlaceholder: 'ለምሳሌ፦ አሁን ይጫወቱ →',
      titleLabel: '✍️ ዋና ርዕስ (Title)፦',
      titlePlaceholder: 'ለምሳሌ፦ በ Sun Games እስከ 50,000 ብር ያሸንፉ!',
      subtitleLabel: '📝 ዝርዝር መግለጫ ጽሑፍ፦',
      subtitlePlaceholder: 'ለምሳሌ፦ ከ 20 በላይ ካርቴላ ለሚይዙ ነፃ ቦነስ ይሰጣል!',
      imageLabel: '🖼️ የማስታወቂያ ምስል (ከስልክ ይምረጡ ወይም Link ያስገቡ)፦',
      imageUrlPlaceholder: 'የምስል URL (https://...) ወይም ከጎን ይምረጡ',
      chooseImageBtn: 'ምስል ምረጥ',
      removeImageBtn: 'ምስል አጥፋ',
      translationsSummary: '🌐 በሌሎች ቋንቋዎች (EN / TI / OM) ትርጉም አማራጭ — ባዶ ከተዉት በራሱ ይተረጎማል',
      updateBannerBtn: '💾 የተስተካከለውን ማስታወቂያ አስቀምጥ',
      addBannerBtn: '📢 አዲስ ማስታወቂያ ለጥፍ',
      existingTitle: (n) => `በዋና ገጽ ላይ ያሉ ማስታወቂያዎች (${n})`,
      noBanners: 'ምንም ማስታወቂያ የለም። ከላይ ባለው ቅጽ አዲስ ማስታወቂያ ይጨምሩ።',
      activeLabel: 'ንቁ (ይታያል)',
      hiddenLabel: 'የተደበቀ',
    },
    banks: {
      agentNoticeTitle: '🏦 የእርስዎ የኤጀንት የባንክ አካውንት',
      agentNoticeDesc:
        'እዚህ የራስዎን ባንክ ወይም ቴሌብር አካውንት መጨመር፣ ማስተካከል እና መደበቅ ይችላሉ፤ ተጫዋቾች በ Wallet ላይ ይመርጡታል። የዋና አድሚን እና የሌሎች ኤጀንቶች አካውንቶች በሴኪዩሪቲ የተቆለፉ ናቸው።',
      editTitle: 'ባንክ ማስተካከያ',
      addOwnTitle: 'የራስዎን ባንክ መጨመሪያ',
      addTitle: 'አዲስ ባንክ መጨመሪያ',
      subtitle: 'እዚህ የሚጨምሩት ባንክ በተጫዋቾች Wallet (Deposit & Withdraw) ላይ ወዲያውኑ ይታያል።',
      shortNameLabel: 'የባንክ አጭር ስም (ለምሳሌ: CBE, Telebirr, Awash)፦',
      shortNamePlaceholder: 'ምሳሌ: Awash ወይም CBE Birr...',
      fullNameLabel: 'ሙሉ የባንክ ስም፦',
      fullNamePlaceholder: 'ምሳሌ: Awash Bank...',
      accountNumLabel: 'የሂሳብ ቁጥር / ስልክ ቁጥር፦',
      accountNumPlaceholder: 'ምሳሌ: 1000112964936 ወይም 0942742684',
      holderLabel: 'የሂሳብ ባለቤት ስም፦',
      holderPlaceholder: 'ምሳሌ: Ezana Gebrehiwot...',
      badgeColorLabel: 'የባንክ መለያ ቀለም፦',
      saveBankBtn: 'የባንክ ለውጦችን አስቀምጥ',
      addBankBtn: '+ አዲስ ባንክ ጨምር',
      listTitle: (a, t) => `ንቁ እና የተደበቁ ባንኮች (${a} ንቁ / ${t} ጠቅላላ)`,
      agentOwnerBadge: (name) => `👤 የኤጀንት (${name})`,
      superAdminOwnerBadge: '🏦 ዋና አድሚን',
      bankActiveBadge: '🟢 ይታያል (Active)',
      bankHiddenBadge: '🔴 ተደብቋል (Hidden)',
      holderPrefix: 'ባለቤት፦',
      lockedReadOnly: '🔒 በዋና አድሚን የተቆለፈ (ለንባብ ብቻ)',
    },
    users: {
      title: (n) => `የተጫዋቾች አስተዳደር (${n})`,
      searchPlaceholder: 'በስም፣ ስልክ ወይም ID ይፈልጉ...',
      onlineNowCount: (n) => `አሁን Online ያሉ፦ ${n} ተጫዋቾች`,
      recentSeenCount: (n) => `(በቅርቡ የገቡ፦ ${n})`,
      showAllBtn: 'ሁሉንም አሳይ',
      onlineOnlyBtn: (n) => `🟢 Online ያሉ ብቻ (${n})`,
      filterAll: (n) => `ሁሉም ተጫዋቾች (${n})`,
      filterOnline: (n) => `🟢 አሁን Online ያሉ (${n})`,
      filterWithBalance: (n) => `ቀሪ ሂሳብ ያላቸው (${n})`,
      filterBlocked: (n) => `የታገዱ ተጫዋቾች (${n})`,
      namePlaceholder: 'ስም',
      phonePlaceholder: 'ስልክ (09...)',
      startBalPlaceholder: 'መነሻ ብር',
      addUserBtn: '+ አዲስ ተጫዋች ጨምር',
      sinceClock: (c) => `ከ ${c} ጀምሮ`,
      durationLabel: (d) => `ቆይታ፦ ${d}`,
      bonusWord: 'ቦነስ',
      referredCountLabel: (n) => `👥 የተጋበዙ፦ ${n} ሰው`,
      referralEarningsLabel: (a) => `💰 ከግብዣ ያገኙት፦ ${a} ብር`,
      codePrefix: 'ኮድ:',
      amountPlaceholder: 'መጠን...',
      unblockBtn: 'እገዳ አንሳ',
      blockBtn: 'አግድ',
    },
    bonuses: {
      title: 'የቦነስ እና የገንዘብ ገደብ ቅንብሮች',
      over20Label: '🎁 ከ 20 ካርቴላ በላይ ለሚይዙ የሚሰጥ ነፃ ካርቴላ ብዛት',
      welcomeLabel: 'የመመዝገቢያ ቦነስ (Welcome Bonus - ብር)',
      referralLabel: 'የጓደኛ ግብዣ ቦነስ (Referral Bonus - ብር)',
      depositBonusLabel: 'የገቢ ቦነስ (Deposit Bonus % — ነባሪ 10%)',
      bonusOnBtn: '🟢 ቦነስ ON (በርቷል)',
      bonusOffBtn: '🔴 ቦነስ OFF (ጠፍቷል)',
      minDepositLabel: 'ዝቅተኛ የገቢ መጠን (Min Deposit - ብር)',
      minWithdrawLabel: 'ዝቅተኛ የወጪ መጠን (Min Withdraw - ብር)',
      jackpotPoolLabel: 'የአሁኑ 5% ጃክፓት ክምችት (ብር)',
      fill1000Btn: '1,000 Br ሙላ',
      saveChangesBtn: 'ለውጦችን አስቀምጥ',
    },
    deposits: {
      title: (n) => `የገቢ ጥያቄዎች (${n})`,
      webhookOnBtn: '🟢 Webhook: ON (Auto)',
      webhookOffBtn: '🔴 Webhook: OFF (እራሴ አጸድቃለሁ)',
      smsWebhookBtn: '📱 SMS Webhook',
      manualWithdrawOn: '🔒 በእጅ ወጪ ማጽደቅ: ON',
      autoWithdrawOn: '⚡ ራስ-ሰር ወጪ: ON',
      cashTitle: 'በቀጥታ በካሽ ገቢ መመዝገቢያ (Direct Cash Deposit)',
      cashSub: 'በጥሬ ገንዘብ (Cash) ለከፈሉ ተጫዋቾች ወዲያውኑ ሂሳባቸውን ይሙሉ',
      selectPlayerLabel: 'ተጫዋች ምረጥ ወይም ስልክ አስገባ፦',
      selectPlayerOption: (n) => `-- ተጫዋች ይምረጡ (${n}) --`,
      cashAmountLabel: 'የካሽ መጠን (ብር)፦',
      cashNoteLabel: 'የደረሰኝ ማስታወሻ (አማራጭ)፦',
      cashNotePlaceholder: 'ማስታወሻ ወይም ደረሰኝ ቁጥር',
      submitCashBtn: '💵 በካሽ ገቢ አድርግ',
      searchPlaceholder: 'ስም፣ ስልክ ወይም Ref ቁጥር...',
      emptyList: 'በዚህ ማጣሪያ ምንም የገቢ ጥያቄ የለም።',
      cashMethodBadge: '💵 በካሽ (Cash)',
      webhookProofBadge: (bank, amt) => `✅ በ SMS Webhook ደርሷል (${bank} • ${amt} Br)`,
      receiptPhotoLabel: '📸 የቴሌግራም የደረሰኝ ፎቶ',
      verifyAndApproveBtn: '✅ በ Webhook አረጋግጥ & አጽድቅ',
    },
    withdrawals: {
      title: (n) => `የወጪ ጥያቄዎች (${n})`,
      searchPlaceholder: 'ስም፣ ስልክ ወይም አካውንት...',
      emptyList: 'በዚህ ማጣሪያ ምንም የወጪ ጥያቄ የለም።',
      accountPrefix: 'አካውንት፦',
    },
    transactions: {
      title: (n) => `ሙሉ የግብይት ታሪክ (${n})`,
      subtitle: 'ገቢ የተደረገው፣ ወጪ የተደረገው፣ ያስተላለፈው፣ ያሸነፈው እና ለጨዋታ የመደበው',
      agentTitle: (n) => `የእርስዎ የኤጀንት የግብይት ታሪክ (${n})`,
      agentSubtitle: 'በእርስዎ ባንኮች እና በእርስዎ መለያ ብቻ የተፈጸሙ የገቢ እና የወጪ ግብይቶች',
      ownerFilterAll: 'ሁሉም ባለቤት',
      ownerFilterMain: '🏦 ዋና አድሚን',
      agentBadgePrefix: '👤 ኤጀንት፦',
      catDeposit: 'ገቢ የተደረገው',
      catWithdraw: 'ወጪ የተደረገው',
      catTransfer: 'ያስተላለፈው',
      catWin: 'ያሸነፈው',
      catBet: 'ለጨዋታ የመደበው',
      allFilter: (n) => `ሁሉም (${n})`,
      searchPlaceholder: 'በስም፣ ስልክ፣ የተቀባይ ስልክ፣ Ref No ወይም ጨዋታ ይፈልጉ...',
      emptyList: 'በዚህ ምድብ የተመዘገበ ግብይት የለም።',
      transferTo: (p) => `ያስተላለፈው → ${p}`,
    },
    smsWebhook: {
      agentTitle: 'የተላኩ የባንክ SMS Webhook መልዕክቶች እና ማረጋገጫ',
      superTitle: 'የባንክ SMS Webhook (0% Commission Auto-Verify)',
      statusOn: '🟢 WEBHOOK ON (Auto-Verify)',
      statusOff: '⏸️ WEBHOOK OFF (Manual)',
      agentSub:
        'በ SMS Webhook የደረሱ የባንክ/ቴሌብር መልዕክቶችን እዚህ ማየት እና ከተጫዋች ገቢ ጋር ማረጋገጥ ይችላሉ (ዋና Secret እና ቅንብሮች የተቆለፉ ናቸው)',
      superOnSub: 'የቴሌብር እና የባንክ SMS ወደ ስልክዎ እንደደረሰ በ 1 ሰከንድ ውስጥ በራሱ ወደ ሲስተሙ ገቢ ይሆናል',
      superOffSub: 'Webhook ጠፍቷል — ሁሉም የገቢ ጥያቄዎች በአድሚን እጅ (Approve) ብቻ እንዲጸድቁ ተደርጓል',
      turnOffBtn: '🔴 Webhook አጥፋ',
      turnOnBtn: '🟢 Webhook አብራ',
      syncLogsBtn: 'መዝገብ አድስ (Sync)',
      targetUrlLabel: '🔗 የ Webhook አድራሻ (Target URL)፦',
      targetUrlHelp: 'ይህን አድራሻ ስልክዎ ላይ ባለው SMS Forwarder ውስጥ Target URL (POST) ላይ ያስገቡት።',
      secretLabel: '🔑 Secret Token / Header Key፦',
      secretHelp: 'በ SMS Forwarder Headers ውስጥ x-webhook-secret ወይም ?secret= ይጠቀሙ።',
      setupGuideTitle: '📲 በ 3 ቀላል ደረጃዎች ስልክዎን ከሲስተሙ ጋር ያገናኙ፦',
      step1Title: 'ደረጃ 1: አፑን ይጫኑ',
      step1Desc: 'የባንክ SMS የሚቀበለው ስልክዎ ላይ "SMS Forwarder" ወይም "SMS to URL" አፕ ይጫኑ።',
      step2Title: 'ደረጃ 2: Rule ያክሉ',
      step2Desc: 'Sender Filter ላይ 127, CBE, Telebirr, Abyssinia, 822 ያስገቡ።',
      step3Title: 'ደረጃ 3: Webhook URL አስገቡ',
      step3Desc: 'Webhook (POST) መርጠው ከላይ ያለውን URL ያስገቡ። ከዚያ በራሱ ይጸድቃል።',
      testTitle: '🧪 የባንክ SMS Webhook መሞከሪያ (Test)',
      testSub: 'የባንክ ደረሰኝ SMS አስገብተው ሲስተሙ እንዴት እንደሚያጸድቅ ይፈትሹ፦',
      senderLabel: 'መላኪያ (Sender)፦',
      smsTextLabel: 'የባንክ SMS ጽሁፍ፦',
      smsTextPlaceholder: 'የባንክ ወይም የቴሌብር SMS እዚህ ያስገቡ...',
      testingBtn: 'እየተፈተሸ ነው...',
      runTestBtn: '🧪 SMS ፍተሽ & አጽድቅ',
      unclaimedTitle: (n) => `📥 ማረጋገጫ የሚጠብቁ የ Webhook ደረሰኞች (${n})`,
      unclaimedSub: 'ተጫዋች መርጠው በ 1 ጠቅ ማረጋገጥ እና ገቢ ማድረግ ይችላሉ',
      matchingPendingBadge: (name, phone) => `🔔 ተዛማጅ Pending ጥያቄ: ${name} (${phone})`,
      selectPlayerOpt: '-- ተጫዋች ይምረጡ --',
      phonePlaceholder: 'ስልክ ቁጥር (09...)',
      verifyingBtn: 'በማረጋገጥ ላይ...',
      verifyAndApproveDepositBtn: '✅ አረጋግጥ & Deposit አጽድቅ',
      verifyAndCreditBtn: '✅ ለተጫዋች አረጋግጥ & ገቢ አድርግ',
      recentLogsTitle: (n) => `📋 በቅርብ የደረሱ የ Webhook SMS መልዕክቶች (${n})`,
      filterUnclaimed: 'ማረጋገጫ የሚጠብቁ',
      filterVerified: 'የተረጋገጡ',
      searchPlaceholder: 'Ref / ስልክ / ባንክ...',
      receiptsCount: (n) => `ደረሰኞች፦ ${n}`,
      noLogsYet: 'ገና ምንም የ Webhook SMS አልተመዘገበም።',
      noFilteredLogs: 'በዚህ ማጣሪያ ውስጥ ምንም የ Webhook SMS አልተገኘም።',
      playerLabel: '👤 ተጫዋች፦',
      matchDepositVerifyBtn: '✅ ከ Deposit ጋር አረጋግጥ & አጽድቅ',
      verifyCreditBtn: '✅ አረጋግጥ & ገቢ አድርግ',
    },
    renderCloud: {
      title: 'Render.com ክላውድ ሰርቨር ማስተዳደሪያ',
      subtitle: 'Sun Bingo በ Render Cloud ላይ ለ 24/7 ስራ የተዘጋጀ ሙሉ ውቅር',
      openDashboardBtn: 'ወደ Render Dashboard ሂድ ➔',
      connectedAccount: 'የተገናኘ አካውንት',
      serviceName: 'የሰርቪስ ስም',
      pgDbLabel: 'PostgreSQL ዳታቤዝ',
      pgConnected: (n) => `✓ ተገናኝቷል (${n} ዋሌት)`,
      pgConnecting: '⚠️ በመገናኘት ላይ...',
      pgMissing: '❌ DATABASE_URL የለም',
      backupWalletsBtn: 'ዋሌቶችን Backup አውርድ (.json)',
      restoreBackupBtn: 'Backup መልስ (Restore)',
      deployHookTitle: '⚡ Render Auto-Deploy Hook',
      deployHookSub: 'ከ Render Dashboard Deploy Hook URL አስገብተው ያስቀምጡ።',
      hookReady: '✓ Hook ዝግጁ ነው',
      hookNotConnected: 'አልተገናኘም',
      saveHookBtn: 'Hook አስቀምጥ',
      triggerDeployBtn: 'አሁን Auto-Deploy አድርግ',
      deployingBtn: 'በመጀመር ላይ...',
      buildStartTitle: 'የ Render Build & Start ቅንብሮች',
      envVarsTitle: 'የ Render Environment ተለዋዋጮች',
      copyAllEnvBtn: 'ሁሉንም Env ኮፒ አድርግ',
      gitPushTitle: '🚀 1-Click ወደ GitHub መላኪያ (Git Push)',
      gitPushSub: 'የ GitHub Repository Link እና Token በማስገባት በቀጥታ git push ያድርጉ።',
      gitRepoLabel: 'GitHub Repository URL፦',
      gitPatLabel: 'GitHub Personal Access Token (PAT)፦',
      gitPushBtn: '🚀 አሁን ወደ GitHub Push አድርግ',
      gitPushingBtn: 'ወደ GitHub እየተላከ ነው...',
      downloadFullZipBtn: 'ሙሉ ZIP አውርድ',
      guideTitle: '📋 በ 5 ቀላል ደረጃዎች በ Render ላይ የመጫኛ መመሪያ፦',
      guideSteps: [
        'ወደ dashboard.render.com ይግቡ።',
        '"New +" ➔ "Web Service" የሚለውን ይጫኑ እና GitHub Repository ይምረጡ።',
        'Name ላይ sun-bingo፣ Runtime ላይ Node ይምረጡ።',
        'Build & Start commands እና Environment Variables ያስገቡ።',
        '"Create Web Service" ይጫኑ፤ በ 2 ደቂቃ ውስጥ መስራት ይጀምራል።',
      ],
    },
    broadcast: {
      autoTitle: '🔔 ራስ-ሰር የጨዋታ መጀመሪያ ማሳወቂያ መቆጣጠሪያ',
      autoSub: 'አዲስ ጨዋታ ሲጀመር በመተግበሪያው እና በ Telegram መልዕክት ይልካል።',
      onLabel: 'ON (ይላካል)',
      offLabel: 'OFF (ቆሟል)',
      formTitle: '📢 አስቸኳይ መልዕክት መላኪያ (App + Telegram Broadcast)',
      formSub: 'ምስል + ጽሑፍ ወይም ጽሑፍ ብቻ በ Telegram እና በ App ላይ መላክ ይችላሉ።',
      targetLabel: 'መድረሻ (Target)',
      targetAll: 'ለሁሉም ተጫዋቾች (All Users)',
      targetSpecific: 'ለግል ተጫዋች (በስልክ ወይም Telegram ID)',
      targetChannel: 'ለ Telegram Channel / Group',
      deliveryLabel: 'የሚላክበት ሁኔታ',
      deliveryTelegramOnly: '🤖 በ Telegram Bot ብቻ',
      deliveryBoth: '📢 በ Telegram Bot + በ App ላይ',
      specificUserLabel: 'የተጫዋች ስልክ ወይም Telegram ID',
      specificUserPlaceholder: 'ለምሳሌ: 0911223344 ወይም Telegram ID...',
      channelLabel: '📣 Telegram Channel / Group @username ወይም ID',
      channelTip: 'ቦትዎ በዚያ Channel/Group ውስጥ Admin መሆን አለበት።',
      addImageLabel: '🖼️ ምስል ያክሉ (አማራጭ)',
      imageUrlPlaceholder: 'የምስል Link (https://...) ወይም ከጎን ይምረጡ',
      pickImageBtn: 'ምስል ምረጥ',
      previewLabel: 'የ Telegram ፖስት ቅድመ እይታ',
      titleOptionalLabel: 'ርዕስ (አማራጭ)',
      titleOptionalPlaceholder: 'ምሳሌ: ☀️ የ Sun Games ልዩ ማስታወቂያ',
      messageLabel: 'መልዕክት / ጽሑፍ',
      messagePlaceholder: 'የሚያስተላልፉትን መልዕክት እዚህ ይጻፉ...',
      sendingBtn: 'በመላክ ላይ...',
      sendPhotoPostBtn: '🖼️ በ Telegram (ምስል + ጽሑፍ) ፖስት አድርግ',
      sendBroadcastBtn: '📢 በ App እና Telegram ላክ',
    },
    agents: {
      securityTitle: '🛡️ የኤጀንት አድሚን ጥበቃ (ዋና ሴኪዩሪቲ የተቆለፈ ነው)',
      securityDesc:
        'እዚህ ለሌሎች ኤጀንቶች የተለየ Admin መለያ በፈለጉት ፈቃድ መፍጠር ይችላሉ። ኤጀንቶች ዋናውን Password/PIN፣ Settings፣ ቦነስ፣ Webhook Secret፣ Render Cloud እና Bot Token ማየትም ሆነ መንካት አይችሉም።',
      webUrlTitle: '🌐 ኤጀንቶች የሚገቡበት የዌብ አድራሻ (Agent Login Web URL)',
      currentUrlLabel: 'አሁን ያለው ሊንክ፦',
      liveUrlLabel: 'ዋናው Live ሊንክ፦',
      webUrlHint: 'ኤጀንቱ ከላይ ያለውን ሊንክ በBrowser ከከፈተ በኋላ በተሰጠው Username & Password ወይም PIN ይገባል።',
      createTitle: '➕ አዲስ የኤጀንት አድሚን ፍጠር',
      displayNameLabel: 'የኤጀንት ስም፦',
      displayNamePlaceholder: 'ምሳሌ፦ Abebe Agent',
      usernameLabel: 'መለያ ስም (Username)፦',
      usernamePlaceholder: 'ምሳሌ፦ abebe01',
      passwordLabel: 'የይለፍ ቃል (Password)፦',
      passwordPlaceholder: 'ቢያንስ 4 ቁምፊ',
      pinLabel: 'ፈጣን PIN (አማራጭ)፦',
      pinPlaceholder: 'አማራጭ (ለምሳሌ 4545)',
      allowedPermsLabel: 'የተፈቀዱ ስራዎች (Permissions)፦',
      permDeposits: '💵 ገቢ ማጽደቅ / በካሽ ገቢ',
      permWithdrawals: '💸 ወጪ ማጽደቅ',
      permBanks: '🏦 የራሱ ባንክ አካውንት',
      permWebhook: '📱 Webhook ማየት እና ማረጋገጥ',
      permUsers: '👥 ተጫዋቾች ማስተዳደር',
      permGames: '🎮 ጨዋታዎችን መቆጣጠር',
      permBroadcast: '📢 መልዕክት መላክ',
      permBanners: '🖼️ ማስታወቂያ ባነር',
      creatingBtn: 'በመፍጠር ላይ...',
      createAgentBtn: 'ኤጀንት አድሚን ፍጠር',
      listTitle: (n) => `የተመዘገቡ ኤጀንቶች (${n})`,
      emptyAgents: 'ገና የተፈጠረ የኤጀንት አድሚን የለም። ከላይ ያለውን ቅጽ በመሙላት መፍጠር ይችላሉ።',
      pinActiveBadge: '📌 PIN ንቁ ነው',
      lastLoginPrefix: 'መጨረሻ የገባበት፦',
      copyLinkBtn: 'ሊንክ ኮፒ',
      disableBtn: 'አግድ',
      enableBtn: 'ፍቀድ',
      newPassPlaceholder: 'አዲስ Password (አማራጭ)',
      newPinPlaceholder: 'አዲስ PIN (አማራጭ)',
      saveEditBtn: 'ለውጡን አስቀምጥ',
      shortPermDeposits: 'ገቢዎች',
      shortPermWithdrawals: 'ወጪዎች',
      shortPermBanks: 'የራሱ ባንክ',
      shortPermWebhook: 'Webhook',
      shortPermUsers: 'ተጫዋቾች',
      shortPermGames: 'ጨዋታዎች',
      shortPermBroadcast: 'መልዕክት',
      shortPermBanners: 'ማስታወቂያዎች',
    },
    settings: {
      tgBotTitle: '🤖 Telegram Bot ማገናኛ (@BotFather Token)',
      tgConnected: (b) => `🟢 ተገናኝቷል: @${b}`,
      tgNotConnected: '🔴 አልተገናኘም (Token ያስገቡ)',
      tgStatusPrefix: '⚠️ የ Telegram ሁኔታ፦',
      connectBotBtn: 'Bot አገናኝ',
      disconnectBotBtn: 'Bot አቋርጥ',
      securityTitle: '🔒 የአድሚን መለያ፣ Password እና PIN መቀየሪያ',
      securitySub: 'የአሁኑን Password ወይም PIN በማስገባት አዲስ Username፣ Password እና PIN መቀየር ይችላሉ።',
      currentCredLabel: 'የአሁኑ PIN ወይም Password (ግዴታ)፦',
      newUsernameLabel: 'አዲስ መለያ ስም / Username (አማራጭ)፦',
      newUsernamePlaceholder: 'አዲስ Username...',
      newPasswordLabel: 'አዲስ Password (አማራጭ)፦',
      newPinLabel: 'አዲስ ሚስጥር PIN (አማራጭ)፦',
      changeCredBtn: '🔒 Password & PIN ቀይር',
      renderCronTitle: '🌐 Render.com & GitHub + Cron-Job ማገናኛ',
      renderCronSub: 'ሰርቨሩ በ Render.com ላይ 24/7 እንዳይተኛ Keep-Alive Ping ማገናኛ',
      connectedReadyBadge: 'ተገናኝቶ ዝግጁ ነው',
      renderUrlLabel: 'የ Render ዌብሳይት URL፦',
      pingingBtn: 'በመፈተሽ ላይ...',
      testPingBtn: 'የቀጥታ Ping ፍተሻ',
      cronGuideTitle: 'ለ Render 24/7 ንቁ የሚያደርጉ የ Cron-Job አማራጮች፦',
      cronUrlLabel: '1. የ Cron-Job.org ፒንግ ማድረጊያ URL፦',
      copyUrlBtn: 'URL ኮፒ',
      cronDesc: 'በ cron-job.org ወይም UptimeRobot ላይ ይህን URL በየ 5 ወይም 10 ደቂቃ እንዲጠራ ያድርጉት።',
      ghActionsTitle: '2. የ GitHub Actions አውቶማቲክ Cron፦',
      ghActionsDesc: 'በፕሮጀክቱ ውስጥ .github/workflows/render-keepalive.yml ተዘጋጅቷል።',
    },
  },

  ti: {
    langName: 'ትግርኛ',
    langOptions: LANG_OPTIONS,
    common: {
      refresh: 'ኣሐድስ',
      save: 'ኣቐምጥ',
      cancel: 'ስረዝ',
      delete: 'ሰርዝ',
      edit: 'ኣስተኻኽል',
      copy: 'ቅዳሕ',
      copied: 'ተቐዲሑ',
      close: 'ዕጸው',
      hide: 'ሕባእ',
      show: 'ኣርኢ',
      all: 'ኩሎም',
      pending: 'ኣብ ትጽቢት',
      approved: 'ዝጸደቐ',
      rejected: 'ዝተነጸገ',
      approve: 'ኣጽድቕ (Approve)',
      reject: 'ንጸግ (Reject)',
      active: 'ንጡፍ (Active)',
      hidden: 'ዝተሓብአ',
      disabled: 'ዝተዓገተ',
      search: 'ድለይ...',
      birr: 'ብር',
      online: 'Online',
      offline: 'Offline',
      yesDelete: 'እወ ሰርዝ',
      cancelShort: 'ተው',
      loading: 'ኣብ ምጽዓን...',
      saving: 'ኣብ ምዕቃብ...',
      syncedToast: '✓ ምስ ሰርቨር ተሐዲሱ (Synced)!',
      serverConnError: '❌ ምስ ሰርቨር ምርኻብ ኣይተኻእለን።',
    },
    hub: {
      superAdminTitle: 'ዋና ማእከል ኣድሚን',
      superAdminSubtitle: 'ባንክታት፣ ተጠቀምቲ፣ መወዓውዒታት፣ ገንዘብን ቁጽጽር ጸወታን ኣብዚ ይመሓደሩ።',
      agentTitle: (name) => `ማእከል ኤጀንት ኣድሚን — ${name}`,
      agentSubtitle: 'ዝተፈቕዱ ስራሕቲ ጥራይ — ዋና ሴኪዩሪቲን ናይ ሲስተም ቅንብርን ዝተዓጽዉ እዮም።',
    },
    loginModal: {
      title: 'መእተዊ ኣድሚንን ኤጀንትን',
      subtitle: 'መዳረሻ ዳሽቦርድ ዋና ኣድሚን ወይ ዝተፈቕደ ኤጀንት',
      setupTitle: 'ፈላሚ ምድላው ዋና ኣድሚን',
      setupSubtitle: 'ቅድሚ ምጅማርኩም ናይ ባዕልኹም መለለዪ ስም፣ መሕለፊ ቃልን PINን ኣዳልዉ።',
      setupPinOptionalLabel: 'ቅልጡፍ PIN (ኣማራጺ — ብውሕዱ 4 ኣሃዝ)፦',
      setupSubmitBtn: 'ዋና ኣድሚን ኣዳሉን እተውን',
      errSetupShort: 'መለለዪ ስም ብውሕዱ 3 ፊደላት፣ መሕለፊ ቃል ድማ ብውሕዱ 4 ፊደላት ክኸውን ኣለዎ!',
      loggedInAsAgent: (name) => `ከም ኤጀንት (${name}) ኣቲኹም ኣለኹም!`,
      loggedInAsSuperAdmin: 'ኣብዚ ሰዓት ከም ዋና ኣድሚን ኣቲኹም ኣለኹም!',
      goToPanel: 'ናብ ኣድሚን ፓነል ኪድ ➔',
      lockAndExit: 'ቆሊፍካ ውጻእ',
      quickPinTab: 'ቅልጡፍ PIN',
      userPassTab: 'Username & Password',
      usernameLabel: 'መለለዪ ስም፦',
      usernamePlaceholder: 'መለለዪ ስም የእትዉ',
      pinLabel: 'ሚስጥር PIN ኣድሚን፦',
      passwordLabel: 'መሕለፊ ቃል፦',
      verifyAndSignIn: 'ኣረጋግጽን እተውን',
      verifying: 'ኣብ ምርግጋጽ...',
      errEmptyCred: 'በጃኹም PIN ወይ መሕለፊ ቃል የእትዉ!',
      errEmptyUser: 'በጃኹም መለለዪ ስም የእትዉ!',
      errInvalidCred: 'ዝተጋገየ መለለዪ ስም፣ PIN ወይ መሕለፊ ቃል!',
    },
    panelLogin: {
      title: 'መእተዊ ቁጽጽር ፓነል (Admin Login)',
      subtitle: 'ናብ ዳሽቦርድ Sun Bingo ንምእታው Username እና Password ወይ PIN የእትዉ።',
      setupTitle: 'ፈላሚ ምድላው ዋና ኣድሚን (First-Time Setup)',
      setupSubtitle: 'ዋና ኣድሚን ገና ኣይተዳለወን። በጃኹም ናይ ባዕልኹም Username እና Password ኣዳልዉ።',
      setupPinOptionalLabel: 'ቅልጡፍ PIN (ኣማራጺ — ብውሕዱ 4 ኣሃዝ)፦',
      setupSubmitBtn: 'ዋና ኣድሚን ኣዳሉን እተውን',
      errSetupShort: 'Username ብውሕዱ 3 ፊደላት፣ Password ድማ ብውሕዱ 4 ፊደላት ክኸውን ኣለዎ!',
      usernameLabel: 'መለለዪ ስም (Username)፦',
      usernamePlaceholder: 'መለለዪ ስም የእትዉ',
      passPinLabel: 'መሕለፊ ቃል / PIN፦',
      signInBtn: 'ናብ ቁጽጽር ዳሽቦርድ እተው',
      verifying: 'ኣብ ምርግጋጽ...',
      errEmpty: 'በጃኹም መለለዪ ስምን መሕለፊ ቃል / PIN የእትዉ!',
      errInvalid: 'ዝተጋገየ መለለዪ ስም፣ መሕለፊ ቃል ወይ PIN!',
    },
    header: {
      agentTitle: (name) => `🛡️ ኤጀንት ኣድሚን — ${name}`,
      superAdminTitle: 'SUN GAMES ማእከል ቁጽጽር ኣድሚን',
      agentAccessBadge: 'መዳረሻ ኤጀንት',
      agentSubtitle: 'ዝተፈቕዱ ስራሕቲ ጥራይ — ዋና ሴኪዩሪቲን ቅንብርን ዝተቆለፉ እዮም',
      superAdminSubtitle: 'Fast Bingo • ልዩ ቢንጎ • Keno • ራሚኖ',
      lockTitle: 'ኣድሚን ቆልፍ',
      lockShort: 'ቆልፍ',
      logout: 'ውጻእ',
      selectLanguage: 'ቋንቋ ምረጹ',
    },
    tabs: {
      overview: 'ሓፈሻዊ (Overview)',
      game_control: 'ቁጽጽር ጸወታ',
      banners: 'መወዓውዒታት',
      banks: 'ባንክታት',
      users: 'ተጻወትቲ (Users)',
      bonuses: 'ቦነስን ገደብን',
      deposits: 'ኣታዊታት (Deposits)',
      withdrawals: 'ወጻኢታት (Withdrawals)',
      transactions: 'ታሪኽ ግብይት',
      sms_webhook: '📱 SMS Webhook',
      render_cloud: '🚀 Render ክላውድ',
      broadcast: 'መልእኽቲ ስደድ',
      agents: '👥 ኤጀንታት',
      settings: 'ቅንብራት (Settings)',
    },
    overview: {
      pgDisconnected: (err) => `⚠️ PostgreSQL ዳታቤዝ ክራኸብ ኣይከኣለን (${err})`,
      pgMissingUrl: '⚠️ PostgreSQL DATABASE_URL ኣይተረኽበን',
      pgWarningDesc:
        'ዳታቤዝ እንተዘይተራኺቡ ኣታዊ/ወጻኢ፣ ዋሌትን Telegram Botን ኣብ Restart ይጠፍኡ። ኣብ Render Environment ትኽክለኛ DATABASE_URL ኣሐድሱ።',
      fixRenderDbBtn: '🚀 Render / DB ኣስተኻኽል',
      botDisconnected: '🤖 Telegram Bot ተቋሪጹ ኣሎ (0 Active Bots)',
      botWarningDesc: 'ካብ Telegram Bot ዝለኣኹ ሕቶታት ኣታውን ወጻእን ናብዚ ክመጹ ኣብ Settings Bot Token ኣራኽቡ።',
      connectBotBtn: '⚙️ Bot ኣራኽብ',
      onlinePlayersTitle: (n) => `ሕጂ Online ዘለዉ ተጻወትቲ (${n})`,
      onlinePlayersSub: 'መን Online ከምዘሎ፣ ካብ ከንደይ ሰዓት ጀሚሩ ከምዝነበረን ግዜ ጻንሒቱን',
      viewAllInUsers: 'ኩሎም ኣብ ተጻወትቲ ርኣይ →',
      noOnlinePlayers: 'ንግዚኡ ዝተመዝገበ Online ተጻዋታይ የለን።',
      joinedAt: 'ዝኣተወሉ ሰዓት፦',
      lastSeenAt: 'መወዳእታ ዝተራእየሉ፦',
      hoursUnit: 'ሰዓት',
      minsUnit: 'ደቒቕ',
      secsUnit: 'ሰከንድ',
      gameFast: '⚡ ቅልጡፍ ቢንጎ',
      gameRegular: '✨ ልዩ ቢንጎ',
      gameKeno: '🎰 Fast Keno',
      gameRamino: '🃏 ራሚኖ',
      gameHome: '🏠 ዋና ገጽ',
      totalUsers: 'ጠቕላላ ተጻወትቲ (Total Users)',
      totalProfit: 'ጠቕላላ ትርፊ ሲስተም (System Profit)',
      totalDeposits: 'ጠቕላላ ዝጸደቑ ኣታዊታት',
      totalWithdrawals: 'ጠቕላላ ዝጸደቑ ወጻኢታት',
      pendingCount: (n) => `${n} ኣብ ትጽቢት`,
      revenueTrendTitle: 'ናይ 30 መዓልቲ መዓልታዊ ኣታውን ትርፍን',
      revenueTrendSub: 'ኣብ ዝሓለፉ 30 መዓልታት ዝተመዝገበ ዝርዝር ኣታዊ፣ ተቐማጭን ወጻእን',
      net30Days: 'ናይ 30 መዓልቲ ንጹህ ትርፊ፦',
      avgPerDay: 'ማእከላይ ብመዓልቲ፦',
      chartNetRevenue: 'ንጹህ ኣታዊ (Net)',
      chartDeposits: 'ተቐማጭ (Deposits)',
      chartWithdrawals: 'ወጻኢ (Withdrawals)',
      chartNoData: 'ምንም ናይ ኣታዊ ዳታ የለን',
      recentGamesTitle: 'ናይ ቀረባ ጸወታታት',
      liveRoomsLink: 'ቀጥታ ክፍልታት →',
      noRecentGames: 'ገና ዝተዛዘመ ጸወታ የለን።',
      gameWord: 'ጸወታ #',
      roomWord: 'ክፍሊ',
      winnerLabel: 'ተዓዋቲ፦',
      cartelaWord: 'ካርቴላ #',
      ballsWord: 'ኩዕሶታት',
      agentStatusTitle: 'ናይ ባዕልኹም ናይ ኤጀንት ኩነታትን ጸብጻብ ኣታዊ/ወጻእን',
      activeStatusBadge: 'ንጡፍ ኤጀንት',
      agentNetBalance: 'ናይ ባዕልኹም ንጹህ ሚዛን (Net)',
      agentTotalDeposits: 'ናይ ባዕልኹም ዝጸደቑ ኣታዊታት',
      agentTotalWithdrawals: 'ናይ ባዕልኹም ዝጸደቑ ወጻኢታት',
      todayLabel: 'ሎሚ',
      approvedShort: 'ዝጸደቑ',
      rejectedShort: 'ዝተነጸጉ',
      myBanksCount: 'ናይ ባዕልኹም ባንክታት',
      addBankBtn: 'ባንክ ኣመሓድር',
      agentPlayerLinkLabel: 'ንተጻወትቲ እትህብዎ ናይ ባዕልኹም ሊንክ፦',
      agentPlayerLinkHint: 'ተጻወትቲ ብዚ ሊንክ እንተኣትዮም ናይ ባዕልኹም ባንክ ቅድሚት ይርአ፣ ኣታውን ወጻእን ድማ ናብዚ ዳሽቦርድኹም ይመጽእ።',
      agentChartSub: 'ኣብ ዝሓለፉ 30 መዓልታት ብግብይታት ኤጀንትኹም ዝተመዝገበ ኣታውን ወጻእን',
    },
    gameControl: {
      visibilityTitle: '👁️ ምርኣይ / ምሕባእ ጸወታታት (Game Visibility)',
      visibilitySub: 'ንምጽጋን ዝደለኹምዎ ጸወታ ካብ ዋና ገጽ ክትሓብኡ ወይ ከተርእዩ ትኽእሉ ኢኹም።',
      frontAdsLabel: (on) => `ናይ ቅድሚት Ads: ${on ? 'ON (ይርአ)' : 'OFF (ጠፊኡ)'}`,
      visibleBadge: 'ይርአ',
      hiddenBadge: 'ተሓቢኡ',
      hideBtn: 'ሕባእ',
      showBtn: 'ኣርኢ',
      fastSub: '10 / 20 / 50 / 100 Br',
      regularSub: (c) => `መደብ፣ ደራሽን ${c} ሕግታትን`,
      kenoSub: (c) => `${c} ተጻዋታይ`,
      raminoSub: (c) => `${c} ብሕታዊ ክፍልታት`,
      kenoTitle: '🎱 መቆጻጸሪ Keno (ቅልጡፍ ኬኖ)',
      kenoDesc: 'ናይ ኬኖ ፍጥነት፣ ሰዓትን ምቁራጽ/ምቕጻልን ኣብዚ ተቆጻጸሩ።',
      kenoPaused: '⏸️ ቆይሙ (PAUSED)',
      kenoLive: '▶️ ኣብ ስራሕ (LIVE)',
      kenoActivePlayers: 'ንጡፋት ተጻወትቲ',
      kenoTotalTickets: 'ጠቕላላ ትኬታት',
      kenoTotalWagered: 'ዝተመደበ ብር',
      kenoTotalPaid: 'ዝተኸፈለ ሽልማት',
      resumeBtn: 'ቀጽል (Resume)',
      pauseBtn: 'ኣቋርጽ (Pause)',
      resetRoundBtn: 'ሓዱሽ ዙር ጀምር',
      raminoTitle: '♠️ ራሚኖ — ብሕታዊ ክፍልታትን ክትትልን',
      raminoDesc: 'ብሕታዊ ክፍልታት ክትጅምሩ፣ ክትዓጽዉ ወይ Reset ክትገብሩ ትኽእሉ።',
      raminoOnline: (n) => `🟢 ${n} ተጻወትቲ ኣብ መስመር`,
      noRaminoRooms: 'ንግዚኡ ዝተኸፈተ Private Room የለን።',
      hostLabel: 'መራሒ፦',
      playersLabel: 'ተጻወትቲ',
      playingBadge: 'ይጻወቱ ኣለዉ',
      waitingBadge: 'ኣብ ትጽቢት',
      e2eeVoiceBadge: '🔒 E2EE ውሑስ ድምጺ',
      forceStartBtn: 'ኣጀምር (Force Start)',
      resetRoomBtn: 'ክፍሊ Reset',
      closeRoomBtn: 'ክፍሊ ዕጸው',
      raminoExportLabel: '📦 ሙሉእ ፋይል ራሚኖ (ንኻልእ Render / GitHub / VPS)፦',
      fullProjectZip: 'ሙሉእ ፕሮጀክት ZIP (.zip)',
      liyuTitle: '👑 መወሰኒ መደብ፣ ደራሽን ደቒቕን ልዩ ቢንጎ',
      liyuDesc: 'መደብ፣ ደራሽን ጸወታ ዝጅምረሉ ደቒቕን ኣብዚ ጽሒፍኩም ወስኑ።',
      openLiyuBoard: 'ቦርድ ልዩ ቢንጎ ክፈት',
      view16Rules: 'ሕግታት ጸወታ ርኣይ',
      roundLabel: 'ዙር #',
      cartelasLabel: 'ካርቴላታት፦',
      stakeWord: 'መደብ',
      derashWord: 'ደራሽ',
      statusPaused: (b) => `⏸️ ቆይሙ (${b}/75)`,
      statusPlaying: (b) => `🟢 ኣብ ጸወታ (${b}/75)`,
      statusCountdown: (s) => `⏱️ ቆጻሪ (${s}s)`,
      statusEnded: (w) => `🏁 ተወዲኡ (${w} ተዓዋቲ)`,
      statusReady: '⚪ ድሉው (ሓዱሽ ዙር)',
      stakeInputLabel: '💵 መጠን መደብ (ETB)፦',
      prizeInputLabel: '🏆 መጠን ደራሽ (ETB)፦',
      minutesInputLabel: '⏱️ ደቒቕ ጸወታ (Minutes)፦',
      selectRuleLabel: '🎲 ሕጊ ጸወታ ምረጽ፦',
      rulePrefix: 'ሕጊ #',
      patternsSectionLabel: 'ብኣድሚን ዝምረጹ ሕግታት ቢንጎ፦',
      selectedRuleLabel: 'ዝተመረጸ ሕጊ፦',
      showLess: '(ንኣሽቱ)',
      showMore: '(ኩሉ ኣርኢ)',
      codesLabel: 'ኮዳት፦',
      saveRoundSettingsBtn: '💾 መደብ፣ ደራሽን ደቒቕን ኣቐምጥ',
      startTimerBtn: (mins) => `⏱️ ብ ${mins} ደቒቕ ቆጻሪ ጀምር`,
      startNewGameNowBtn: '🚀 ሓዱሽ ጸወታ ሕጂ ጀምር',
      fastRoomsTitle: '⚡ ቀጥታ ክፍልታት Fast Bingo (10 / 20 / 50 / 100 Br)',
      playersCardsLabel: 'ተጻወትቲ / ካርቴላታት፦',
      prizePoolLabel: 'ደራሽ (Pot)፦',
      systemProfitLabel: 'ትርፊ ሲስተም፦',
      ballsDrawnLabel: 'ዝተጸውዑ ኩዕሶታት፦',
      countdown15sBtn: '⚡ 15s ቆጻሪ',
      playPauseBtn: 'ጀምር / ኣቋርጽ',
      speedBlockerLiyu: 'ፍጥነት ኩዕሶን መዕገቲ ካርቴላን (ልዩ ቢንጎ)',
      speedBlockerFast: (tier) => `ፍጥነት ኩዕሶን መዕገቲ ካርቴላን (Room ${tier} Br)`,
      playBtn: 'ጀምር',
      nextBallBtn: 'ቀጻሊ ኩዕሶ',
      restartBtn: 'ከም ብሓዱሽ',
      cartelaPlaceholderFast: 'ቁጽሪ ካርቴላ (1 - 500)',
      cartelaPlaceholderReg: 'ቁጽሪ ካርቴላ',
      blockCartelaBtn: 'ካርቴላ ዕገት',
      boardMsgLabel: '📢 ኣብ ቦርድ ጸወታ (Show More) ንተጻወትቲ ዝርአ መልእኽቲ ጽሓፍ፦',
      boardMsgPlaceholder: 'ንኣብነት፦ እንቋዕ ብደሓን መጻእኩም! ሎሚ ፍሉይ ቦነስ ኣሎ...',
      postBoardMsgBtn: 'መልእኽቲ ለጥፍ',
      clearBtn: 'ሰርዝ',
      activeBoardMsgPrefix: '✅ ሕጂ ኣብ Show More ዝርአ መልእኽቲ፦',
      over20BonusLabel: '🎁 ልዕሊ 20 ካርቴላ ንዝሕዙ ዝወሃብ ነጻ ቦነስ ካርቴላ (0 – 30)፦',
      setOver20BonusBtn: 'በዝሒ ቦነስ ካርቴላ ወስን',
      manualApprovalTitle: 'መረጋገጺ ቢንጎን መጽደቒ ሽልማትን',
      manualApprovalDesc: 'ተጻዋታይ ቢንጎ ምስ ዝገብር ቁጽሪ ካርቴላኡ ኣእቲኹም ከተጽድቑሉ ትኽእሉ፦',
      cartelaNumPlaceholder: 'ቁጽሪ ካርቴላ (ንኣብነት 12)...',
      approveWinBtn: '🏆 ቢንጎ ኣጽድቕን ሸልምን',
      pendingClaimsTitle: (n) => `📋 መረጋገጺ ዝጽበዩ ቢንጎታት (${n})`,
      pendingClaimsHint: 'በጃኹም ኣረጋጊጽኩም ኣጽድቑ',
      patternCompleteBadge: 'ቅዲ ተማሊኡ',
      approveAndAwardBtn: '✅ ኣጽድቕን ሸልምን',
      blockedCartelasTitle: (n) => `ዝተዓገቱ ካርቴላታት (${n})፦`,
      unblockTitle: 'ካብ እገዳ ነጻ ግበር',
      approveShort: 'ኣጽድቕ',
      statusStarting: (s) => `ይጅምር ኣሎ (${s}s)`,
    },
    banners: {
      frontAdsTitle: 'ናይ ቅድሚት ገጽ መወዓውዒ (Front Page Ads)',
      frontAdsOnDesc: 'ሕጂ ኣብ ዋና ገጽ ዘሎ መወዓውዒ ንተጻወትቲ ይርአ ኣሎ። ንምጥፋእ OFF ጠውቑ።',
      frontAdsOffDesc: 'ሕጂ ኣብ ዋና ገጽ ዘሎ መወዓውዒ ብሙሉኡ ጠፊኡ ኣሎ።',
      turnAdsOffBtn: '🚫 Ads OFF ግበር (ሕባእ)',
      turnAdsOnBtn: '👁️ Ads ON ግበር (ኣርኢ)',
      creatorTitle: 'መወዓውዒታትን ስእልታትን ዋና ገጽ (Banners & Ads)',
      creatorSub: 'ኣብ ዋና ገጽ ዝርኣዩ መወዓውዒታት ጽሑፍ ጽሓፉ ወይ ስእሊ ምረጹ።',
      cancelEditBtn: '✕ ምስትኽኻል ስረዝ',
      badgeLabel: '🏷️ ላዕለዋይ ሓጺር መለለዪ (Badge)፦',
      badgePlaceholder: 'ንኣብነት፦ SUN GAMES ፍሉይ መወዓውዒ',
      colorLabel: '🎨 ሕብሪ ካርድ፦',
      colorEmerald: 'ቀጠልያ (Emerald)',
      colorBlue: 'ሰማያዊ (Blue)',
      colorAmber: 'ወርቃዊ (Gold)',
      colorRose: 'ቀይሕ / ሮዝ (Rose)',
      targetGameLabel: '🎮 ምስ ተነኽአ ዝኽፈት ጸወታ፦',
      targetNone: 'መወዓውዒ ጥራይ (No Redirect)',
      ctaLabel: '🔘 ጽሑፍ መጠወቒ (CTA)፦',
      ctaPlaceholder: 'ንኣብነት፦ ሕጂ ተጻወቱ →',
      titleLabel: '✍️ ዋና ኣርእስቲ (Title)፦',
      titlePlaceholder: 'ንኣብነት፦ ኣብ Sun Games ክሳብ 50,000 ብር ተዓወቱ!',
      subtitleLabel: '📝 ዝርዝር መግለጺ ጽሑፍ፦',
      subtitlePlaceholder: 'ንኣብነት፦ ልዕሊ 20 ካርቴላ ንዝሕዙ ነጻ ቦነስ ይወሃብ!',
      imageLabel: '🖼️ ስእሊ መወዓውዒ (ካብ ስልኪ ምረጹ ወይ Link የእትዉ)፦',
      imageUrlPlaceholder: 'ስእሊ URL (https://...) ወይ ካብ ጎኒ ምረጹ',
      chooseImageBtn: 'ስእሊ ምረጽ',
      removeImageBtn: 'ስእሊ ሰርዝ',
      translationsSummary: '🌐 ብኻልኦት ቋንቋታት (EN / TI / OM) ትርጉም — ባዶ እንተገዲፍኩሞ ባዕሉ ይትርጉም',
      updateBannerBtn: '💾 ዝተስተኻኸለ መወዓውዒ ኣቐምጥ',
      addBannerBtn: '📢 ሓዱሽ መወዓውዒ ለጥፍ',
      existingTitle: (n) => `ኣብ ዋና ገጽ ዘለዉ መወዓውዒታት (${n})`,
      noBanners: 'ምንም መወዓውዒ የለን። ካብ ላዕሊ ሓዱሽ ወስኹ።',
      activeLabel: 'ንጡፍ (ይርአ)',
      hiddenLabel: 'ዝተሓብአ',
    },
    banks: {
      agentNoticeTitle: '🏦 ናይ ባዕልኹም ናይ ኤጀንት ባንክ ኣካውንት',
      agentNoticeDesc:
        'ኣብዚ ናይ ባዕልኹም ባንክ ወይ ቴሌብር ኣካውንት ክትውስኹ፣ ክተስተኻኽሉን ክትሓብኡን ትኽእሉ ኢኹም። ናይ ዋና ኣድሚንን ካልኦት ኤጀንታትን ኣካውንታት ዝተዓጽዉ እዮም።',
      editTitle: 'ባንክ ምስትኽኻል',
      addOwnTitle: 'ናይ ባዕልኹም ባንክ መወሰኺ',
      addTitle: 'ሓዱሽ ባንክ መወሰኺ',
      subtitle: 'ኣብዚ እትውስኽዎ ባንክ ኣብ ዋሌት ተጻወትቲ ብቐጥታ ይርአ።',
      shortNameLabel: 'ሓጺር ስም ባንክ (ንኣብነት: CBE, Telebirr, Awash)፦',
      shortNamePlaceholder: 'ንኣብነት: Awash ወይ CBE Birr...',
      fullNameLabel: 'ሙሉእ ስም ባንክ፦',
      fullNamePlaceholder: 'ንኣብነት: Awash Bank...',
      accountNumLabel: 'ቁጽሪ ሕሳብ / ቁጽሪ ስልኪ፦',
      accountNumPlaceholder: 'ንኣብነት: 1000112964936 ወይ 0942742684',
      holderLabel: 'ስም ዋና ሕሳብ፦',
      holderPlaceholder: 'ንኣብነት: Ezana Gebrehiwot...',
      badgeColorLabel: 'ሕብሪ መለለዪ ባንክ፦',
      saveBankBtn: 'ለውጥታት ባንክ ኣቐምጥ',
      addBankBtn: '+ ሓዱሽ ባንክ ወስኽ',
      listTitle: (a, t) => `ንጡፋትን ዝተሓብኡን ባንክታት (${a} ንጡፍ / ${t} ጠቕላላ)`,
      agentOwnerBadge: (name) => `👤 ናይ ኤጀንት (${name})`,
      superAdminOwnerBadge: '🏦 ዋና ኣድሚን',
      bankActiveBadge: '🟢 ይርአ (Active)',
      bankHiddenBadge: '🔴 ተሓቢኡ (Hidden)',
      holderPrefix: 'ዋና፦',
      lockedReadOnly: '🔒 ብዋና ኣድሚን ዝተቆለፈ (ንንባብ ጥራይ)',
    },
    users: {
      title: (n) => `ምሕደራ ተጻወትቲ (${n})`,
      searchPlaceholder: 'ብስም፣ ስልኪ ወይ ID ድለዩ...',
      onlineNowCount: (n) => `ሕጂ Online ዘለዉ፦ ${n} ተጻወትቲ`,
      recentSeenCount: (n) => `(ኣብ ቀረባ ዝኣተዉ፦ ${n})`,
      showAllBtn: 'ኩሉ ኣርኢ',
      onlineOnlyBtn: (n) => `🟢 Online ዘለዉ ጥራይ (${n})`,
      filterAll: (n) => `ኩሎም ተጻወትቲ (${n})`,
      filterOnline: (n) => `🟢 ሕጂ Online ዘለዉ (${n})`,
      filterWithBalance: (n) => `ሕሳብ ዘለዎም (${n})`,
      filterBlocked: (n) => `ዝተዓገቱ ተጻወትቲ (${n})`,
      namePlaceholder: 'ስም',
      phonePlaceholder: 'ስልኪ (09...)',
      startBalPlaceholder: 'መበገሲ ብር',
      addUserBtn: '+ ሓዱሽ ተጻዋታይ ወስኽ',
      sinceClock: (c) => `ካብ ${c} ጀሚሩ`,
      durationLabel: (d) => `ጻንሒት፦ ${d}`,
      bonusWord: 'ቦነስ',
      referredCountLabel: (n) => `👥 ዝተዓደሙ፦ ${n} ሰብ`,
      referralEarningsLabel: (a) => `💰 ካብ ዕድመ ዝረኸብዎ፦ ${a} ብር`,
      codePrefix: 'ኮድ:',
      amountPlaceholder: 'መጠን...',
      unblockBtn: 'እገዳ ኣልዕል',
      blockBtn: 'ዕገት',
    },
    bonuses: {
      title: 'ቅንብራት ቦነስን ገደብ ገንዘብን',
      over20Label: '🎁 ልዕሊ 20 ካርቴላ ንዝሕዙ ዝወሃብ በዝሒ ነጻ ካርቴላ',
      welcomeLabel: 'ቦነስ ምዝገባ (Welcome Bonus - ብር)',
      referralLabel: 'ቦነስ ዕድመ ዓርኪ (Referral Bonus - ብር)',
      depositBonusLabel: 'ቦነስ ኣታዊ (Deposit Bonus % — ነባሪ 10%)',
      bonusOnBtn: '🟢 ቦነስ ON (በሪሁ)',
      bonusOffBtn: '🔴 ቦነስ OFF (ጠፊኡ)',
      minDepositLabel: 'ዝተሓተ መጠን ኣታዊ (Min Deposit - ብር)',
      minWithdrawLabel: 'ዝተሓተ መጠን ወጻኢ (Min Withdraw - ብር)',
      jackpotPoolLabel: 'ናይ ሕጂ 5% ጃክፖት ክምችት (ብር)',
      fill1000Btn: '1,000 Br ምላእ',
      saveChangesBtn: 'ለውጥታት ኣቐምጥ',
    },
    deposits: {
      title: (n) => `ሕቶታት ኣታዊ (${n})`,
      webhookOnBtn: '🟢 Webhook: ON (Auto)',
      webhookOffBtn: '🔴 Webhook: OFF (ባዕለይ ከጽድቕ)',
      smsWebhookBtn: '📱 SMS Webhook',
      manualWithdrawOn: '🔒 ብኢድ ወጻኢ ምጽዳቕ: ON',
      autoWithdrawOn: '⚡ ባዕሉ ወጻኢ: ON',
      cashTitle: 'ብቐጥታ ብጥረ ገንዘብ (Cash) ኣታዊ መመዝገቢ',
      cashSub: 'ብጥረ ገንዘብ ንዝኸፈሉ ተጻወትቲ ብቕጽበት ሕሳቦም ምልኡ',
      selectPlayerLabel: 'ተጻዋታይ ምረጽ ወይ ስልኪ የእትው፦',
      selectPlayerOption: (n) => `-- ተጻዋታይ ምረጹ (${n}) --`,
      cashAmountLabel: 'መጠን ካሽ (ብር)፦',
      cashNoteLabel: 'መዘኻኸሪ ደረሰኝ (ኣማራጺ)፦',
      cashNotePlaceholder: 'መዘኻኸሪ ወይ ቁጽሪ ደረሰኝ',
      submitCashBtn: '💵 ብካሽ ኣታዊ ግበር',
      searchPlaceholder: 'ስም፣ ስልኪ ወይ Ref ቁጽሪ...',
      emptyList: 'በዚ መጻረዪ ምንም ናይ ኣታዊ ሕቶ የለን።',
      cashMethodBadge: '💵 ብካሽ (Cash)',
      webhookProofBadge: (bank, amt) => `✅ ብ SMS Webhook በጺሑ (${bank} • ${amt} Br)`,
      receiptPhotoLabel: '📸 ስእሊ ደረሰኝ ቴሌግራም',
      verifyAndApproveBtn: '✅ ብ Webhook ኣረጋግጽ & ኣጽድቕ',
    },
    withdrawals: {
      title: (n) => `ሕቶታት ወጻኢ (${n})`,
      searchPlaceholder: 'ስም፣ ስልኪ ወይ ኣካውንት...',
      emptyList: 'በዚ መጻረዪ ምንም ናይ ወጻኢ ሕቶ የለን።',
      accountPrefix: 'ኣካውንት፦',
    },
    transactions: {
      title: (n) => `ሙሉእ ታሪኽ ግብይት (${n})`,
      subtitle: 'ዝኣተወ፣ ዝወጸ፣ ዝተመሓላለፈ፣ ዝተዓወተን ንጸወታ ዝተመደበን',
      agentTitle: (n) => `ናይ ባዕልኹም ታሪኽ ግብይት ኤጀንት (${n})`,
      agentSubtitle: 'ብባንክታትኩምን ብመለለዪኹምን ጥራይ ዝተፈጸሙ ኣታውን ወጻእን',
      ownerFilterAll: 'ኩሎም ዋናታት',
      ownerFilterMain: '🏦 ዋና ኣድሚን',
      agentBadgePrefix: '👤 ኤጀንት፦',
      catDeposit: 'ዝኣተወ ገንዘብ',
      catWithdraw: 'ዝወጸ ገንዘብ',
      catTransfer: 'ዝተመሓላለፈ',
      catWin: 'ዝተዓወቶ',
      catBet: 'ንጸወታ ዝመደቦ',
      allFilter: (n) => `ኩሎም (${n})`,
      searchPlaceholder: 'ብስም፣ ስልኪ፣ ተቐባሊ ስልኪ፣ Ref No ወይ ጸወታ ድለዩ...',
      emptyList: 'ኣብዚ ምድብ ዝተመዝገበ ግብይት የለን።',
      transferTo: (p) => `ዝተመሓላለፈ → ${p}`,
    },
    smsWebhook: {
      agentTitle: 'ዝተላእኩ መልእኽትታት ባንክ SMS Webhookን መረጋገጽን',
      superTitle: 'ናይ ባንክ SMS Webhook (0% Commission Auto-Verify)',
      statusOn: '🟢 WEBHOOK ON (Auto-Verify)',
      statusOff: '⏸️ WEBHOOK OFF (Manual)',
      agentSub:
        'ብ SMS Webhook ዝበጽሑ ናይ ባንክ/ቴሌብር መልእኽትታት ኣብዚ ክትርእዩን ከተረጋግጹን ትኽእሉ (ዋና Secret ዝተዓጽወ እዩ)',
      superOnSub: 'SMS ባንክን ቴሌብርን ናብ ስልክኹም ምስ በጽሐ ኣብ 1 ሰከንድ ባዕሉ ናብ ሲስተም የእትዎ',
      superOffSub: 'Webhook ጠፊኡ ኣሎ — ኩሎም ኣታዊታት ብኢድ ኣድሚን (Approve) ጥራይ ይጸድቁ',
      turnOffBtn: '🔴 Webhook ኣጥፍእ',
      turnOnBtn: '🟢 Webhook ወልዕ',
      syncLogsBtn: 'መዝገብ ኣሐድስ',
      targetUrlLabel: '🔗 ኣድራሻ Webhook (Target URL)፦',
      targetUrlHelp: 'ነዚ ኣድራሻ ኣብ ስልክኹም SMS Forwarder ኣብ Target URL (POST) የእትዉዎ።',
      secretLabel: '🔑 Secret Token / Header Key፦',
      secretHelp: 'ኣብ SMS Forwarder Headers x-webhook-secret ወይ ?secret= ተጠቐሙ።',
      setupGuideTitle: '📲 ብ 3 ቀለልቲ ደረጃታት ስልክኹም ምስ ሲስተም ኣራኽቡ፦',
      step1Title: 'ደረጃ 1: ኣፕ ጽዓኑ',
      step1Desc: 'ናይ ባንክ SMS ኣብ ዝቕበል ስልክኹም "SMS Forwarder" ወይ "SMS to URL" ጽዓኑ።',
      step2Title: 'ደረጃ 2: Rule ወስኹ',
      step2Desc: 'ኣብ Sender Filter 127, CBE, Telebirr, Abyssinia, 822 የእትዉ።',
      step3Title: 'ደረጃ 3: Webhook URL የእትዉ',
      step3Desc: 'Webhook (POST) መሪጽኩም ነቲ URL የእትዉ። ድሕሪኡ ባዕሉ የጽድቕ።',
      testTitle: '🧪 መፈተኒ SMS Webhook (Test)',
      testSub: 'ናይ ባንክ SMS ኣእቲኹም ሲስተም ከመይ ከምዘጽድቕ ፈትኑ፦',
      senderLabel: 'ላኣኺ (Sender)፦',
      smsTextLabel: 'ጽሑፍ ባንክ SMS፦',
      smsTextPlaceholder: 'ናይ ባንክ ወይ ቴሌብር SMS ኣብዚ የእትዉ...',
      testingBtn: 'ኣብ ምፍታን...',
      runTestBtn: '🧪 SMS ፈትሽ & ኣጽድቕ',
      unclaimedTitle: (n) => `📥 መረጋገጺ ዝጽበዩ ደረሰኛት Webhook (${n})`,
      unclaimedSub: 'ተጻዋታይ መሪጽኩም ብ 1 ንኽኪ ከተረጋግጹ ትኽእሉ',
      matchingPendingBadge: (name, phone) => `🔔 ዝሰማማዕ Pending ሕቶ: ${name} (${phone})`,
      selectPlayerOpt: '-- ተጻዋታይ ምረጹ --',
      phonePlaceholder: 'ቁጽሪ ስልኪ (09...)',
      verifyingBtn: 'ኣብ ምርግጋጽ...',
      verifyAndApproveDepositBtn: '✅ ኣረጋግጽ & Deposit ኣጽድቕ',
      verifyAndCreditBtn: '✅ ንተጻዋታይ ኣረጋግጽ & ኣታዊ ግበር',
      recentLogsTitle: (n) => `📋 ኣብ ቀረባ ዝበጽሑ መልእኽትታት Webhook SMS (${n})`,
      filterUnclaimed: 'መረጋገጺ ዝጽበዩ',
      filterVerified: 'ዝተረጋገጹ',
      searchPlaceholder: 'Ref / ስልኪ / ባንክ...',
      receiptsCount: (n) => `ደረሰኛት፦ ${n}`,
      noLogsYet: 'ገና ምንም ናይ Webhook SMS ኣይተመዝገበን።',
      noFilteredLogs: 'ኣብዚ መጻረዪ ምንም Webhook SMS ኣይተረኽበን።',
      playerLabel: '👤 ተጻዋታይ፦',
      matchDepositVerifyBtn: '✅ ምስ Deposit ኣረጋግጽ & ኣጽድቕ',
      verifyCreditBtn: '✅ ኣረጋግጽ & ኣታዊ ግበር',
    },
    renderCloud: {
      title: 'ምሕደራ Render.com ክላውድ ሰርቨር',
      subtitle: 'Sun Bingo ኣብ Render Cloud ን 24/7 ስራሕ ዝተዳለወ ውቅር',
      openDashboardBtn: 'ናብ Render Dashboard ኪድ ➔',
      connectedAccount: 'ዝተኣሳሰረ ኣካውንት',
      serviceName: 'ስም ሰርቪስ',
      pgDbLabel: 'PostgreSQL ዳታቤዝ',
      pgConnected: (n) => `✓ ተራኺቡ (${n} ዋሌት)`,
      pgConnecting: '⚠️ ይራኸብ ኣሎ...',
      pgMissing: '❌ DATABASE_URL የለን',
      backupWalletsBtn: 'ዋሌታት Backup ኣውርድ (.json)',
      restoreBackupBtn: 'Backup ምለስ (Restore)',
      deployHookTitle: '⚡ Render Auto-Deploy Hook',
      deployHookSub: 'ካብ Render Dashboard Deploy Hook URL የእትዉ።',
      hookReady: '✓ Hook ድሉው እዩ',
      hookNotConnected: 'ኣይተራኸበን',
      saveHookBtn: 'Hook ኣቐምጥ',
      triggerDeployBtn: 'ሕጂ Auto-Deploy ግበር',
      deployingBtn: 'ይጅምር ኣሎ...',
      buildStartTitle: 'ቅንብራት Render Build & Start',
      envVarsTitle: 'ተለዋወጥቲ Render Environment',
      copyAllEnvBtn: 'ኩሉ Env ቅዳሕ',
      gitPushTitle: '🚀 1-Click ናብ GitHub መልኣኺ (Git Push)',
      gitPushSub: 'GitHub Repository Linkን Tokenን ብምእታው ብቐጥታ git push ግበሩ።',
      gitRepoLabel: 'GitHub Repository URL፦',
      gitPatLabel: 'GitHub Personal Access Token (PAT)፦',
      gitPushBtn: '🚀 ሕጂ ናብ GitHub Push ግበር',
      gitPushingBtn: 'ናብ GitHub ይለኣኽ ኣሎ...',
      downloadFullZipBtn: 'ሙሉእ ZIP ኣውርድ',
      guideTitle: '📋 ብ 5 ቀለልቲ ደረጃታት ኣብ Render መጽዓኒ መምርሒ፦',
      guideSteps: [
        'ናብ dashboard.render.com እተዉ።',
        '"New +" ➔ "Web Service" ጠዊቕኩም GitHub Repository ምረጹ።',
        'ኣብ Name sun-bingo፣ ኣብ Runtime Node ምረጹ።',
        'Build & Start commandsን Environment Variablesን የእትዉ።',
        '"Create Web Service" ጠውቑ፤ ኣብ 2 ደቒቕ ምስራሕ ይጅምር።',
      ],
    },
    broadcast: {
      autoTitle: '🔔 መቆጻጸሪ ባዕሉ ዝለኣኽ መፍለጢ መጀመሪ ጸወታ',
      autoSub: 'ሓዱሽ ጸወታ ምስ ዝጅምር ኣብ ኣፕን Telegramን ባዕሉ መልእኽቲ ይልእኽ።',
      onLabel: 'ON (ይለኣኽ)',
      offLabel: 'OFF (ቆይሙ)',
      formTitle: '📢 ህጹጽ መልእኽቲ መልኣኺ (App + Telegram Broadcast)',
      formSub: 'ስእሊ + ጽሑፍ ወይ ጽሑፍ ጥራይ ብ Telegramን ኣፕን ክትልእኹ ትኽእሉ።',
      targetLabel: 'መዕለቢ (Target)',
      targetAll: 'ንኹሎም ተጻወትቲ (All Users)',
      targetSpecific: 'ንብሕታዊ ተጻዋታይ (ስልኪ ወይ Telegram ID)',
      targetChannel: 'ን Telegram Channel / Group',
      deliveryLabel: 'ኣገባብ መልኣኺ',
      deliveryTelegramOnly: '🤖 ብ Telegram Bot ጥራይ',
      deliveryBoth: '📢 ብ Telegram Bot + ኣብ App',
      specificUserLabel: 'ስልኪ ተጻዋታይ ወይ Telegram ID',
      specificUserPlaceholder: 'ንኣብነት: 0911223344 ወይ Telegram ID...',
      channelLabel: '📣 Telegram Channel / Group @username ወይ ID',
      channelTip: 'ቦትኩም ኣብቲ Channel/Group ኣድሚን ክኸውን ኣለዎ።',
      addImageLabel: '🖼️ ስእሊ ወስኹ (ኣማራጺ)',
      imageUrlPlaceholder: 'ስእሊ Link (https://...) ወይ ካብ ጎኒ ምረጹ',
      pickImageBtn: 'ስእሊ ምረጽ',
      previewLabel: 'ቅድመ ምርኣይ ፖስት Telegram',
      titleOptionalLabel: 'ኣርእስቲ (ኣማራጺ)',
      titleOptionalPlaceholder: 'ንኣብነት: ☀️ ፍሉይ መወዓውዒ Sun Games',
      messageLabel: 'መልእኽቲ / ጽሑፍ',
      messagePlaceholder: 'እትልእኽዎ መልእኽቲ ኣብዚ ጽሓፉ...',
      sendingBtn: 'ይለኣኽ ኣሎ...',
      sendPhotoPostBtn: '🖼️ ብ Telegram (ስእሊ + ጽሑፍ) ፖስት ግበር',
      sendBroadcastBtn: '📢 ብ Appን Telegramን ስደድ',
    },
    agents: {
      securityTitle: '🛡️ ሓለዋ ኤጀንት ኣድሚን (ዋና ሴኪዩሪቲ ዝተዓጽወ እዩ)',
      securityDesc:
        'ኣብዚ ንኻልኦት ኤጀንታት ብዝደለኹምዎ ፍቓድ መለለዪ ክትፈጥሩ ትኽእሉ። ኤጀንታት ዋና Password/PIN፣ Settings፣ ቦነስ፣ Webhook Secret፣ Render Cloudን Bot Tokenን ክርእዩ ኣይክእሉን።',
      webUrlTitle: '🌐 ኤጀንታት ዝኣትዉሉ ኣድራሻ ዌብ (Agent Login Web URL)',
      currentUrlLabel: 'ናይ ሕጂ ሊንክ፦',
      liveUrlLabel: 'ዋና Live ሊንክ፦',
      webUrlHint: 'ኤጀንቲ ነቲ ሊንክ ኣብ Browser ከፊቱ ብዝተዋህቦ Username & Password ወይ PIN ይኣቱ።',
      createTitle: '➕ ሓዱሽ ኤጀንት ኣድሚን ፍጠር',
      displayNameLabel: 'ስም ኤጀንት፦',
      displayNamePlaceholder: 'ንኣብነት፦ Abebe Agent',
      usernameLabel: 'መለለዪ ስም (Username)፦',
      usernamePlaceholder: 'ንኣብነት፦ abebe01',
      passwordLabel: 'መሕለፊ ቃል (Password)፦',
      passwordPlaceholder: 'ውሑዱ 4 ፊደል',
      pinLabel: 'ቅልጡፍ PIN (ኣማራጺ)፦',
      pinPlaceholder: 'ኣማራጺ (ንኣብነት 4545)',
      allowedPermsLabel: 'ዝተፈቕዱ ስራሕቲ (Permissions)፦',
      permDeposits: '💵 ኣታዊ ምጽዳቕ / ብካሽ',
      permWithdrawals: '💸 ወጻኢ ምጽዳቕ',
      permBanks: '🏦 ናይ ባዕሉ ባንክ ኣካውንት',
      permWebhook: '📱 Webhook ምርኣይን ምርግጋጽን',
      permUsers: '👥 ምሕደራ ተጻወትቲ',
      permGames: '🎮 ቁጽጽር ጸወታታት',
      permBroadcast: '📢 መልእኽቲ ምልኣኽ',
      permBanners: '🖼️ ባነር መወዓውዒ',
      creatingBtn: 'ኣብ ምፍጣር...',
      createAgentBtn: 'ኤጀንት ኣድሚን ፍጠር',
      listTitle: (n) => `ዝተመዝገቡ ኤጀንታት (${n})`,
      emptyAgents: 'ገና ዝተፈጥረ ኤጀንት ኣድሚን የለን።',
      pinActiveBadge: '📌 PIN ንጡፍ',
      lastLoginPrefix: 'መወዳእታ ዝኣተወሉ፦',
      copyLinkBtn: 'ሊንክ ቅዳሕ',
      disableBtn: 'ዕገት',
      enableBtn: 'ፍቐድ',
      newPassPlaceholder: 'ሓዱሽ Password (ኣማራጺ)',
      newPinPlaceholder: 'ሓዱሽ PIN (ኣማራጺ)',
      saveEditBtn: 'ለውጢ ኣቐምጥ',
      shortPermDeposits: 'ኣታዊታት',
      shortPermWithdrawals: 'ወጻኢታት',
      shortPermBanks: 'ናይ ባዕሉ ባንክ',
      shortPermWebhook: 'Webhook',
      shortPermUsers: 'ተጻወትቲ',
      shortPermGames: 'ጸወታታት',
      shortPermBroadcast: 'መልእኽቲ',
      shortPermBanners: 'መወዓውዒ',
    },
    settings: {
      tgBotTitle: '🤖 መራኸቢ Telegram Bot (@BotFather Token)',
      tgConnected: (b) => `🟢 ተራኺቡ: @${b}`,
      tgNotConnected: '🔴 ኣይተራኸበን (Token የእትዉ)',
      tgStatusPrefix: '⚠️ ኩነታት Telegram፦',
      connectBotBtn: 'Bot ኣራኽብ',
      disconnectBotBtn: 'Bot ኣቋርጽ',
      securityTitle: '🔒 መቀየሪ መለለዪ ኣድሚን፣ Passwordን PINን',
      securitySub: 'ናይ ሕጂ Password ወይ PIN ብምእታው ሓዱሽ Username፣ Passwordን PINን ክትቅይሩ ትኽእሉ።',
      currentCredLabel: 'ናይ ሕጂ PIN ወይ Password (ግዴታ)፦',
      newUsernameLabel: 'ሓዱሽ መለለዪ ስም / Username (ኣማራጺ)፦',
      newUsernamePlaceholder: 'ሓዱሽ Username...',
      newPasswordLabel: 'ሓዱሽ Password (ኣማራጺ)፦',
      newPinLabel: 'ሓዱሽ ሚስጥር PIN (ኣማራጺ)፦',
      changeCredBtn: '🔒 Password & PIN ቀይር',
      renderCronTitle: '🌐 Render.com & GitHub + Cron-Job መራኸቢ',
      renderCronSub: 'ሰርቨር ኣብ Render.com 24/7 ከይደቀሰ ዝጸንሐሉ Keep-Alive Ping',
      connectedReadyBadge: 'ተራኺቡ ድሉው እዩ',
      renderUrlLabel: 'URL ዌብሳይት Render፦',
      pingingBtn: 'ይፍተሽ ኣሎ...',
      testPingBtn: 'ቀጥታ ፈተነ Ping',
      cronGuideTitle: 'ኣብ Render 24/7 ንጡፍ ዝገብሩ ኣማራጺታት Cron-Job፦',
      cronUrlLabel: '1. URL መነቓቕሒ Cron-Job.org፦',
      copyUrlBtn: 'URL ቅዳሕ',
      cronDesc: 'ኣብ cron-job.org ወይ UptimeRobot ነዚ URL በብ 5 ወይ 10 ደቒቕ ከምዝጽዋዕ ግበሩ።',
      ghActionsTitle: '2. ኣውቶማቲክ Cron GitHub Actions፦',
      ghActionsDesc: 'ኣብ ውሽጢ ፕሮጀክት .github/workflows/render-keepalive.yml ተዳልዩ ኣሎ።',
    },
  },

  om: {
    langName: 'Afaan Oromoo',
    langOptions: LANG_OPTIONS,
    common: {
      refresh: 'Haaromsi',
      save: 'Olkaaʼi',
      cancel: 'Haqii',
      delete: 'Balleessi',
      edit: 'Gulaali',
      copy: 'Garagalchi',
      copied: 'Garagalfameera',
      close: 'Cufi',
      hide: 'Dhoksi',
      show: 'Mulʼisi',
      all: 'Hunda',
      pending: 'Eegaa Jira',
      approved: 'Mirkanaaʼe',
      rejected: 'Kuffifame',
      approve: 'Mirkaneessi (Approve)',
      reject: 'Kuffisi (Reject)',
      active: 'Hojjetaa (Active)',
      hidden: 'Dhokfame',
      disabled: 'Cufame',
      search: 'Barbaadi...',
      birr: 'ETB',
      online: 'Online',
      offline: 'Offline',
      yesDelete: 'Eeyyee Balleessi',
      cancelShort: 'Dhiisi',
      loading: 'Feʼamaa jira...',
      saving: 'Olkaaʼamaa jira...',
      syncedToast: '✓ Sarvara waliin haaromfameera!',
      serverConnError: '❌ Sarvara waliin wal qunnamuun hin dandaʼamne.',
    },
    hub: {
      superAdminTitle: 'Giddugala Bulchiinsaa Olaanaa',
      superAdminSubtitle: 'Baankonni, fayyadamtoonni, beeksisnii fi toʼannoon taphaa asitti hogganamu.',
      agentTitle: (name) => `Paanaalii Bulchaa Ejentii — ${name}`,
      agentSubtitle: 'Hojiiwwan hayyamaman qofa — nageenyi olaanaanii fi qindaaʼinni sirnaa cufamoodha.',
    },
    loginModal: {
      title: 'Seensa Bulchaa fi Ejentii',
      subtitle: 'Daashboordii Bulchaa Olaanaa ykn Ejentii Hayyamame',
      setupTitle: 'Qindaaʼina Bulchaa Olaanaa Jalqabaa',
      setupSubtitle: 'Jalqabuuf maqaa fayyadamaa, jecha iccitii fi PIN keessan qindeessaa.',
      setupPinOptionalLabel: 'PIN Ariifataa (Filannoo — lakkoofsa 4+):',
      setupSubmitBtn: 'Bulchaa Qindeessii Seeni',
      errSetupShort: 'Maqaan fayyadamaa qubee 3+, jechi iccitii immoo qubee 4+ taʼuu qaba!',
      loggedInAsAgent: (name) => `Akka Ejentii (${name}) tti seentaniittu!`,
      loggedInAsSuperAdmin: 'Yeroo ammaa akka Bulchaa Olaanaatti seentaniittu!',
      goToPanel: 'Gara Paanaalii Bulchiinsaa ➔',
      lockAndExit: 'Cufii Bahi',
      quickPinTab: 'PIN Ariifataa',
      userPassTab: 'Username & Password',
      usernameLabel: 'Maqaa Fayyadamaa:',
      usernamePlaceholder: 'Maqaa fayyadamaa galchi',
      pinLabel: 'PIN Icchitii Bulchaa:',
      passwordLabel: 'Jecha Iccitii:',
      verifyAndSignIn: 'Mirkaneessii Seeni',
      verifying: 'Mirkaneessaa jira...',
      errEmptyCred: 'Maaloo PIN ykn jecha iccitii galchaa!',
      errEmptyUser: 'Maaloo maqaa fayyadamaa galchaa!',
      errInvalidCred: 'Maqaan fayyadamaa, PIN ykn jechi iccitii sirrii miti!',
    },
    panelLogin: {
      title: 'Seensa Daashboordii Bulchiinsaa',
      subtitle: 'Daashboordii Sun Bingo seenuuf Username fi Password ykn PIN galchaa.',
      setupTitle: 'Qindaaʼina Bulchaa Olaanaa Jalqabaa',
      setupSubtitle: 'Bulchaan olaanaan hin qindoofne. Maaloo Username fi Password keessan uumaa.',
      setupPinOptionalLabel: 'PIN Ariifataa (Filannoo — lakkoofsa 4+):',
      setupSubmitBtn: 'Bulchaa Qindeessii Seeni',
      errSetupShort: 'Username qubee 3+, Password immoo qubee 4+ taʼuu qaba!',
      usernameLabel: 'Maqaa Fayyadamaa (Username):',
      usernamePlaceholder: 'Maqaa fayyadamaa galchi',
      passPinLabel: 'Jecha Iccitii / PIN:',
      signInBtn: 'Gara Daashboordii Seeni',
      verifying: 'Mirkaneessaa jira...',
      errEmpty: 'Maaloo maqaa fayyadamaa fi jecha iccitii / PIN galchaa!',
      errInvalid: 'Maqaan, jechi iccitii ykn PIN sirrii miti!',
    },
    header: {
      agentTitle: (name) => `🛡️ Bulchaa Ejentii — ${name}`,
      superAdminTitle: 'Giddugala Toʼannoo SUN GAMES',
      agentAccessBadge: 'Hayyama Ejentii',
      agentSubtitle: 'Hojiiwwan hayyamaman qofa — nageenyi olaanaan cufamaadha',
      superAdminSubtitle: 'Fast Bingo • Biingoo Addaa • Keno • Raaminoo',
      lockTitle: 'Bulchaa Cufi',
      lockShort: 'Cufi',
      logout: 'Bahi',
      selectLanguage: 'Afaan Filadhu',
    },
    tabs: {
      overview: 'Cuunfaa (Overview)',
      game_control: 'Toʼannoo Taphaa',
      banners: 'Beeksisa',
      banks: 'Baankota',
      users: 'Taphattoota (Users)',
      bonuses: 'Boonasii fi Daangaa',
      deposits: 'Galii (Deposits)',
      withdrawals: 'Baasii (Withdrawals)',
      transactions: 'Seenaa Daldalaa',
      sms_webhook: '📱 SMS Webhook',
      render_cloud: '🚀 Render Cloud',
      broadcast: 'Ergaa Dabarsi',
      agents: '👥 Ejentoota',
      settings: 'Qindaaʼina (Settings)',
    },
    overview: {
      pgDisconnected: (err) => `⚠️ Kuusaan deetaa PostgreSQL wal hin qunnamne (${err})`,
      pgMissingUrl: '⚠️ PostgreSQL DATABASE_URL hin argamne',
      pgWarningDesc:
        'Kuusaan deetaa yoo hin wal qunnamne galii/baasii, waaletii fi Telegram Bot yeroo Restart baduu dandaʼu.',
      fixRenderDbBtn: '🚀 Render / DB Sirreessi',
      botDisconnected: '🤖 Telegram Bot addaan citeera (0 Active Bots)',
      botWarningDesc: 'Gaaffilee Telegram Bot gara bulchaatti akka dhufan Settings keessatti Bot Token wal qunnamsiisaa.',
      connectBotBtn: '⚙️ Bot Wal Qunnamsiisi',
      onlinePlayersTitle: (n) => `Taphattoota Amma Online Jiran (${n})`,
      onlinePlayersSub: 'Eenyu akka Online jiru, yoom akka seenee fi yeroo turtii',
      viewAllInUsers: 'Hunda Users keessatti Ilaali →',
      noOnlinePlayers: 'Yeroof taphataan Online galmaaʼe hin jiru.',
      joinedAt: 'Yeroo seene:',
      lastSeenAt: 'Yeroo dhumaa mulʼate:',
      hoursUnit: 'saʼaatii',
      minsUnit: 'daqiiqaa',
      secsUnit: 'sekondii',
      gameFast: '⚡ Biingoo Ariifataa',
      gameRegular: '✨ Biingoo Addaa',
      gameKeno: '🎰 Fast Keno',
      gameRamino: '🃏 Raaminoo',
      gameHome: '🏠 Fuula Duraa',
      totalUsers: 'Baayʼina Taphattootaa (Total Users)',
      totalProfit: 'Buʼaa Sirnaa Waliigalaa (System Profit)',
      totalDeposits: 'Galii Mirkanaaʼe (Approved Deposits)',
      totalWithdrawals: 'Baasii Mirkanaaʼe (Approved Withdrawals)',
      pendingCount: (n) => `${n} Eegaa jira`,
      revenueTrendTitle: 'Sochii Galii fi Buʼaa Guyyaa 30',
      revenueTrendSub: 'Galii qulqulluu, galii fi baasii guyyoota 30 darbanii',
      net30Days: 'Buʼaa Qulqulluu Guyyaa 30:',
      avgPerDay: 'Giddugaleessa Guyyaatti:',
      chartNetRevenue: 'Galii Qulqulluu (Net)',
      chartDeposits: 'Galii (Deposits)',
      chartWithdrawals: 'Baasii (Withdrawals)',
      chartNoData: 'Deetaan galii hin jiru',
      recentGamesTitle: 'Taphoota Dhihoo',
      liveRoomsLink: 'Kutaalee Kallattii →',
      noRecentGames: 'Taphni xumurame ammaaf hin jiru.',
      gameWord: 'Tapha #',
      roomWord: 'Kutaa',
      winnerLabel: 'Injifataa:',
      cartelaWord: 'Kaartelaa #',
      ballsWord: 'kubbaalee',
      agentStatusTitle: 'Haala Ejentii Keessanii fi Cuunfaa Galii/Baasii',
      activeStatusBadge: 'Ejentii Hojjetaa',
      agentNetBalance: 'Haftee Qulqulluu Keessan (Net)',
      agentTotalDeposits: 'Galii Keessan Kan Mirkanaaʼe',
      agentTotalWithdrawals: 'Baasii Keessan Kan Mirkanaaʼe',
      todayLabel: 'Harʼa',
      approvedShort: 'Mirkanaaʼe',
      rejectedShort: 'Kuffifame',
      myBanksCount: 'Baankota Keessan',
      addBankBtn: 'Baankii Bulchi',
      agentPlayerLinkLabel: 'Liinkii Taphattootaa Keessan:',
      agentPlayerLinkHint: 'Taphattoonni liinkii kanaan yoo seenan baankiin keessan dursa mulʼata; galii fi baasiinis gara daashboordii keessanii dhufa.',
      agentChartSub: 'Sochii galii fi baasii ejentii keessanii guyyoota 30 darbanii',
    },
    gameControl: {
      visibilityTitle: '👁️ Mulʼisuu / Dhoksuu Taphootaa',
      visibilitySub: 'Tapha suphamu fuula duraarraa dhoksuu ykn deebistanii mulʼisuu dandeessu.',
      frontAdsLabel: (on) => `Beeksisa Fuula Duraa: ${on ? 'ON (Mulʼata)' : 'OFF (Cufame)'}`,
      visibleBadge: 'Mulʼata',
      hiddenBadge: 'Dhokfame',
      hideBtn: 'Dhoksi',
      showBtn: 'Mulʼisi',
      fastSub: '10 / 20 / 50 / 100 ETB',
      regularSub: (c) => `Maddaa, badhaasaa fi seerota ${c}`,
      kenoSub: (c) => `Taphattoota ${c}`,
      raminoSub: (c) => `Kutaalee dhuunfaa ${c}`,
      kenoTitle: '🎱 Toʼannoo Keno (Fast Keno)',
      kenoDesc: 'Saffisa marsaa Keno, saʼaatii fi dhaabuu/itti fufuu asitti toʼadhaa.',
      kenoPaused: '⏸️ Dhaabateera (PAUSED)',
      kenoLive: '▶️ Hojjechaa Jira (LIVE)',
      kenoActivePlayers: 'Taphattoota Hojii Irraa',
      kenoTotalTickets: 'Tikkeetota Waliigalaa',
      kenoTotalWagered: 'Maallaqa Qabame',
      kenoTotalPaid: 'Badhaasa Kaffalame',
      resumeBtn: 'Itti Fufi (Resume)',
      pauseBtn: 'Dhaabi (Pause)',
      resetRoundBtn: 'Marsaa Haaraa Jalqabi',
      raminoTitle: '♠️ Raaminoo — Kutaalee Dhuunfaa fi Toʼannoo',
      raminoDesc: 'Kutaalee dhuunfaa jalqabsiisuu, cufuu ykn Reset gochuu dandeessu.',
      raminoOnline: (n) => `🟢 Taphattoota ${n} Online`,
      noRaminoRooms: 'Yeroof Kutaan Dhuunfaa baname hin jiru.',
      hostLabel: 'Hogganaa:',
      playersLabel: 'Taphattoota',
      playingBadge: 'Taphachaa jiru',
      waitingBadge: 'Eegaa jiru',
      e2eeVoiceBadge: '🔒 Sagalee E2EE Icchitaaʼaa',
      forceStartBtn: 'Jalqabsiisi',
      resetRoomBtn: 'Kutaa Reset',
      closeRoomBtn: 'Kutaa Cufi',
      raminoExportLabel: '📦 Faayila Raaminoo Guutuu (Render / GitHub / VPS):',
      fullProjectZip: 'Pirojektii Guutuu ZIP (.zip)',
      liyuTitle: '👑 Qindaaʼina Biingoo Addaa (Maddaa, Badhaasa fi Daqiiqaa)',
      liyuDesc: 'Hanga maddaalee, badhaasaa fi daqiiqaa jalqabaa asitti barreessuun murteessaa.',
      openLiyuBoard: 'Boordii Biingoo Addaa Bani',
      view16Rules: 'Seerota Taphaa Ilaali',
      roundLabel: 'Marsaa #',
      cartelasLabel: 'Kaartelaawwan:',
      stakeWord: 'Maddaa',
      derashWord: 'Badhaasa',
      statusPaused: (b) => `⏸️ Dhaabate (${b}/75)`,
      statusPlaying: (b) => `🟢 Taphachaa jira (${b}/75)`,
      statusCountdown: (s) => `⏱️ Lakkaaʼaa (${s}s)`,
      statusEnded: (w) => `🏁 Xumurame (${w} injifataa)`,
      statusReady: '⚪ Qophii (Marsaa Haaraa)',
      stakeInputLabel: '💵 Hanga Maddaa (Stake - ETB):',
      prizeInputLabel: '🏆 Hanga Badhaasaa (Prize - ETB):',
      minutesInputLabel: '⏱️ Daqiiqaa Taphaa (Minutes):',
      selectRuleLabel: '🎲 Seera Taphaa Filadhu:',
      rulePrefix: 'Seera #',
      patternsSectionLabel: 'Seerotaa fi Akkaataa Biingoo Bulchaadhaan Filataman:',
      selectedRuleLabel: 'Seera Filatame:',
      showLess: '(Xiqqeessi)',
      showMore: '(Hunda Mulʼisi)',
      codesLabel: 'Koodota:',
      saveRoundSettingsBtn: '💾 Maddaa, Badhaasaa fi Daqiiqaa Olkaaʼi',
      startTimerBtn: (mins) => `⏱️ Lakkaaʼaa Daqiiqaa ${mins} Jalqabi`,
      startNewGameNowBtn: '🚀 Tapha Haaraa Amma Jalqabi',
      fastRoomsTitle: '⚡ Kutaalee Kallattii Fast Bingo (10 / 20 / 50 / 100 ETB)',
      playersCardsLabel: 'Taphattoota / Kaartelaa:',
      prizePoolLabel: 'Badhaasa (Pot):',
      systemProfitLabel: 'Buʼaa Sirnaa:',
      ballsDrawnLabel: 'Kubbaalee Waamaman:',
      countdown15sBtn: '⚡ Lakkaaʼaa 15s',
      playPauseBtn: 'Jalqabi / Dhaabi',
      speedBlockerLiyu: 'Saffisa Kubbaa fi Dhorkaa Kaartelaa (Biingoo Addaa)',
      speedBlockerFast: (tier) => `Saffisa Kubbaa fi Dhorkaa Kaartelaa (Kutaa ${tier} ETB)`,
      playBtn: 'Jalqabi',
      nextBallBtn: 'Kubbaa Itti Aanu',
      restartBtn: 'Irra Deebiʼi',
      cartelaPlaceholderFast: 'Lakkoofsa Kaartelaa (1 - 500)',
      cartelaPlaceholderReg: 'Lakkoofsa Kaartelaa',
      blockCartelaBtn: 'Kaartelaa Dhorki',
      boardMsgLabel: '📢 Ergaa boordii taphaa (Show More) irratti taphattootaaf mulʼatu barreessi:',
      boardMsgPlaceholder: 'Fkn: Baga nagaan dhuftan! Harʼa boonasiin addaa jira...',
      postBoardMsgBtn: 'Ergaa Maxxansi',
      clearBtn: 'Haqi',
      activeBoardMsgPrefix: '✅ Ergaa amma Show More irratti mulʼatu:',
      over20BonusLabel: '🎁 Kaartelaa 20 oliif kaartelaa boonasii bilisaa kennamu (0 – 30):',
      setOver20BonusBtn: 'Baayʼina Boonasii Murteessi',
      manualApprovalTitle: 'Mirkaneessa Biingoo fi Badhaasa Bulchaa',
      manualApprovalDesc: 'Taphataan yoo biingoo guute lakkoofsa kaartelaa galchuun injifataa mirkaneessuu dandeessu:',
      cartelaNumPlaceholder: 'Lakkoofsa Kaartelaa (Fkn 12)...',
      approveWinBtn: '🏆 Biingoo Mirkaneessi & Badhaasi',
      pendingClaimsTitle: (n) => `📋 Biingoowwan Mirkaneessa Eegan (${n})`,
      pendingClaimsHint: 'Maaloo mirkaneessaa',
      patternCompleteBadge: 'Boci Guutameera',
      approveAndAwardBtn: '✅ Mirkaneessi & Badhaasi',
      blockedCartelasTitle: (n) => `Kaartelaawwan Dhorkaman (${n}):`,
      unblockTitle: 'Dhorkaa kaasi',
      approveShort: 'Mirkaneessi',
      statusStarting: (s) => `JALQABAA JIRA (${s}s)`,
    },
    banners: {
      frontAdsTitle: 'Beeksisa Fuula Duraa (Front Page Ads)',
      frontAdsOnDesc: 'Ammatti beeksisni fuula duraa taphattootaaf ni mulʼata. Cufuuf OFF tuqaa.',
      frontAdsOffDesc: 'Ammatti beeksisni fuula duraa guutummaatti dhokfameera.',
      turnAdsOffBtn: '🚫 Ads OFF Godhi (Dhoksi)',
      turnAdsOnBtn: '👁️ Ads ON Godhi (Mulʼisi)',
      creatorTitle: 'Beeksisaalee fi Suuraalee Fuula Duraa',
      creatorSub: 'Barreeffama beeksisaa barreessaa ykn suuraa bilbila keessanirraa filadhaa.',
      cancelEditBtn: '✕ Gulaala Dhiisi',
      badgeLabel: '🏷️ Mallattoo Gabaabaa Gubbaa (Badge):',
      badgePlaceholder: 'Fkn: Beeksisa Addaa SUN GAMES',
      colorLabel: '🎨 Halluu Kaardii:',
      colorEmerald: 'Magariisa (Emerald)',
      colorBlue: 'Cuquliisa (Blue)',
      colorAmber: 'Warqee (Gold)',
      colorRose: 'Diimaa (Rose)',
      targetGameLabel: '🎮 Tapha yeroo tuqamu banamu:',
      targetNone: 'Beeksisa Qofa (No Redirect)',
      ctaLabel: '🔘 Barreeffama Qabduu (CTA):',
      ctaPlaceholder: 'Fkn: Amma Taphadhu →',
      titleLabel: '✍️ Mata-duree Guddaa (Title):',
      titlePlaceholder: 'Fkn: Sun Games irratti hanga 50,000 ETB injifadhaa!',
      subtitleLabel: '📝 Ibsa Balʼaa:',
      subtitlePlaceholder: 'Fkn: Kaartelaa 20 oliif boonasiin bilisaa ni kennama!',
      imageLabel: '🖼️ Suuraa Beeksisa (Bilbilarraa filadhu ykn Link galchi):',
      imageUrlPlaceholder: 'Link Suuraa (https://...) ykn cinaarraa filadhu',
      chooseImageBtn: 'Suuraa Filadhu',
      removeImageBtn: 'Suuraa Haqi',
      translationsSummary: '🌐 Hiikkaa Afaanota Biroo (EN / TI / OM) — duwwaa yoo dhiiftan ofumaan hiikama',
      updateBannerBtn: '💾 Beeksisa Gulaalame Olkaaʼi',
      addBannerBtn: '📢 Beeksisa Haaraa Maxxansi',
      existingTitle: (n) => `Beeksisaalee Fuula Duraa Jiran (${n})`,
      noBanners: 'Beeksisni tokkollee hin jiru. Gubbaarratti haaraa dabalaa.',
      activeLabel: 'Hojjetaa (Mulʼata)',
      hiddenLabel: 'Dhokfame',
    },
    banks: {
      agentNoticeTitle: '🏦 Herrega Baankii Ejentii Keessanii',
      agentNoticeDesc:
        'Asitti baankii ykn Telebirr keessan dabaluu, gulaaluu fi dhoksuu dandeessu. Herregoonni bulchaa olaanaa fi ejentoota biroo eegamoodha.',
      editTitle: 'Baankii Gulaali',
      addOwnTitle: 'Baankii Keessan Dabalaa',
      addTitle: 'Baankii Haaraa Dabali',
      subtitle: 'Baankiin asitti dabaltan Waaletii taphattootaa irratti battalumatti mulʼata.',
      shortNameLabel: 'Maqaa Gabaabaa Baankii (Fkn: CBE, Telebirr, Awash):',
      shortNamePlaceholder: 'Fkn: Awash ykn CBE Birr...',
      fullNameLabel: 'Maqaa Guutuu Baankii:',
      fullNamePlaceholder: 'Fkn: Awash Bank...',
      accountNumLabel: 'Lakkoofsa Herregaa / Bilbilaa:',
      accountNumPlaceholder: 'Fkn: 1000112964936 ykn 0942742684',
      holderLabel: 'Maqaa Abbaa Herregaa:',
      holderPlaceholder: 'Fkn: Ezana Gebrehiwot...',
      badgeColorLabel: 'Halluu Mallattoo Baankii:',
      saveBankBtn: 'Jijjiirama Baankii Olkaaʼi',
      addBankBtn: '+ Baankii Haaraa Dabali',
      listTitle: (a, t) => `Baankota Hojjetanii fi Dhokfaman (${a} Hojjetaa / ${t} Waliigalaa)`,
      agentOwnerBadge: (name) => `👤 Kan Ejentii (${name})`,
      superAdminOwnerBadge: '🏦 Bulchaa Olaanaa',
      bankActiveBadge: '🟢 Mulʼata (Active)',
      bankHiddenBadge: '🔴 Dhokfame (Hidden)',
      holderPrefix: 'Abbaa:',
      lockedReadOnly: '🔒 Bulchaa Olaanaadhaan Cufame (Dubbisuu Qofa)',
    },
    users: {
      title: (n) => `Bulchiinsa Taphattootaa (${n})`,
      searchPlaceholder: 'Maqaa, bilbila ykn ID dhaan barbaadi...',
      onlineNowCount: (n) => `Amma Online: Taphattoota ${n}`,
      recentSeenCount: (n) => `(Dhihootti seenan: ${n})`,
      showAllBtn: 'Hunda Mulʼisi',
      onlineOnlyBtn: (n) => `🟢 Online Qofa (${n})`,
      filterAll: (n) => `Taphattoota Hunda (${n})`,
      filterOnline: (n) => `🟢 Amma Online (${n})`,
      filterWithBalance: (n) => `Maallaqa Kan Qaban (${n})`,
      filterBlocked: (n) => `Kan Dhorkaman (${n})`,
      namePlaceholder: 'Maqaa',
      phonePlaceholder: 'Bilbila (09...)',
      startBalPlaceholder: 'Haftee Jalqabaa',
      addUserBtn: '+ Taphataa Haaraa Dabali',
      sinceClock: (c) => `Erga ${c} jalqabee`,
      durationLabel: (d) => `Turtii: ${d}`,
      bonusWord: 'Boonasii',
      referredCountLabel: (n) => `👥 Affeeraman: ${n}`,
      referralEarningsLabel: (a) => `💰 Galii Affeerraa: ${a} ETB`,
      codePrefix: 'Koodii:',
      amountPlaceholder: 'Hanga...',
      unblockBtn: 'Dhorkaa Kaasi',
      blockBtn: 'Dhorki',
    },
    bonuses: {
      title: 'Qindaaʼina Boonasii fi Daangaa Maallaqaa',
      over20Label: '🎁 Kaartelaa 20 oliif kaartelaa bilisaa kennamu',
      welcomeLabel: 'Boonasii Simannaa (Welcome Bonus - ETB)',
      referralLabel: 'Boonasii Affeerraa Hiriyyaa (Referral Bonus - ETB)',
      depositBonusLabel: 'Boonasii Galii (Deposit Bonus % — Durtii 10%)',
      bonusOnBtn: '🟢 Boonasii ON (Banaa)',
      bonusOffBtn: '🔴 Boonasii OFF (Cufaa)',
      minDepositLabel: 'Galii Xiqqaa (Min Deposit - ETB)',
      minWithdrawLabel: 'Baasii Xiqqaa (Min Withdraw - ETB)',
      jackpotPoolLabel: 'Kuusaa Jaakpootii 5% Ammaa (ETB)',
      fill1000Btn: '1,000 ETB Guuti',
      saveChangesBtn: 'Jijjiirama Olkaaʼi',
    },
    deposits: {
      title: (n) => `Gaaffilee Galii (${n})`,
      webhookOnBtn: '🟢 Webhook: ON (Auto)',
      webhookOffBtn: '🔴 Webhook: OFF (Harkaan)',
      smsWebhookBtn: '📱 SMS Webhook',
      manualWithdrawOn: '🔒 Baasii Harkaan Mirkaneessuu: ON',
      autoWithdrawOn: '⚡ Baasii Ofumaan: ON',
      cashTitle: 'Galmee Galii Maallaqa Kallattii (Cash Deposit)',
      cashSub: 'Taphattoota maallaqa callaa (Cash) kaffalaniif battalumatti herrega guutaa',
      selectPlayerLabel: 'Taphataa filadhu ykn bilbila galchi:',
      selectPlayerOption: (n) => `-- Taphataa Filadhu (${n}) --`,
      cashAmountLabel: 'Hanga Kaashii (ETB):',
      cashNoteLabel: 'Yaadannoo Nagahee (Dirqama miti):',
      cashNotePlaceholder: 'Yaadannoo ykn lakkoofsa nagahee',
      submitCashBtn: '💵 Kaashiidhaan Galii Godhi',
      searchPlaceholder: 'Maqaa, bilbila ykn Ref No...',
      emptyList: 'Gaaffiin galii asitti hin argamne.',
      cashMethodBadge: '💵 Kaashii (Cash)',
      webhookProofBadge: (bank, amt) => `✅ SMS Webhook dhaan gaʼeera (${bank} • ${amt} ETB)`,
      receiptPhotoLabel: '📸 Suuraa Nagahee Telegram',
      verifyAndApproveBtn: '✅ Webhook dhaan Mirkaneessi & Raggaasisi',
    },
    withdrawals: {
      title: (n) => `Gaaffilee Baasii (${n})`,
      searchPlaceholder: 'Maqaa, bilbila ykn herrega...',
      emptyList: 'Gaaffiin baasii asitti hin argamne.',
      accountPrefix: 'Herrega:',
    },
    transactions: {
      title: (n) => `Seenaa Daldalaa Guutuu (${n})`,
      subtitle: 'Galii, baasii, dabarsoo, injifannoo fi maddaalee taphaa',
      agentTitle: (n) => `Seenaa Daldalaa Ejentii Keessanii (${n})`,
      agentSubtitle: 'Galii fi baasii baankota keessanii fi herrega keessaniin raawwataman qofa',
      ownerFilterAll: 'Abbaa Hunda',
      ownerFilterMain: '🏦 Bulchaa Olaanaa',
      agentBadgePrefix: '👤 Ejentii:',
      catDeposit: 'Galii',
      catWithdraw: 'Baasii',
      catTransfer: 'Dabarsoo',
      catWin: 'Injifannoo',
      catBet: 'Taphaaf Qabame',
      allFilter: (n) => `Hunda (${n})`,
      searchPlaceholder: 'Maqaa, bilbila, Ref No ykn taphaan barbaadi...',
      emptyList: 'Kana keessatti daldalli galmaaʼe hin jiru.',
      transferTo: (p) => `Ergame → ${p}`,
    },
    smsWebhook: {
      agentTitle: 'Ergaawwan SMS Webhook Baankii fi Mirkaneessa',
      superTitle: 'SMS Webhook Baankii (0% Commission Auto-Verify)',
      statusOn: '🟢 WEBHOOK ON (Auto-Verify)',
      statusOff: '⏸️ WEBHOOK OFF (Manual)',
      agentSub:
        'Ergaawwan baankii/Telebirr SMS Webhook dhaan dhufan asitti ilaaluu fi mirkaneessuu dandeessu',
      superOnSub: 'SMS baankii akkuma bilbila keessan gaʼeen sekondii 1 keessatti ofumaan mirkanaaʼa',
      superOffSub: 'Webhook cufameera — gaaffileen galii hundi harkaan mirkanaaʼuu qabu',
      turnOffBtn: '🔴 Webhook Cufi',
      turnOnBtn: '🟢 Webhook Bani',
      syncLogsBtn: 'Haaromsi (Sync)',
      targetUrlLabel: '🔗 Teessoo Webhook (Target URL):',
      targetUrlHelp: 'Teessoo kana appii SMS Forwarder keessatti Target URL (POST) irratti galchaa.',
      secretLabel: '🔑 Secret Token / Header Key:',
      secretHelp: 'SMS Forwarder Headers keessatti x-webhook-secret ykn ?secret= fayyadamaa.',
      setupGuideTitle: '📲 Tarkaanfiiwwan Salphaa 3n Bilbila Keessan Wal Qunnamsiisaa:',
      step1Title: 'Tarkaanfii 1: Appii Feʼaa',
      step1Desc: 'Bilbila SMS baankii fudhatu irratti "SMS Forwarder" ykn "SMS to URL" feʼaa.',
      step2Title: 'Tarkaanfii 2: Rule Dabalaa',
      step2Desc: 'Sender Filter keessatti 127, CBE, Telebirr, Abyssinia, 822 galchaa.',
      step3Title: 'Tarkaanfii 3: Webhook URL Galchaa',
      step3Desc: 'Webhook (POST) filachuun URL gubbaa galchaa. Sana booda ofumaan hojjeta.',
      testTitle: '🧪 Yaalii SMS Webhook (Test Simulator)',
      testSub: 'SMS baankii galchuun sirni akkamitti akka mirkaneessu ilaalaa:',
      senderLabel: 'Ergaa (Sender):',
      smsTextLabel: 'Barreeffama SMS Baankii:',
      smsTextPlaceholder: 'SMS baankii ykn Telebirr asitti galchaa...',
      testingBtn: 'Qorachaa jira...',
      runTestBtn: '🧪 SMS Qoradhu & Mirkaneessi',
      unclaimedTitle: (n) => `📥 Nagaheewwan Webhook Mirkaneessa Eegan (${n})`,
      unclaimedSub: 'Taphataa filachuun cuqaasa tokkoon mirkaneessaa',
      matchingPendingBadge: (name, phone) => `🔔 Gaaffii Pending Walfakkaatu: ${name} (${phone})`,
      selectPlayerOpt: '-- Taphataa Filadhu --',
      phonePlaceholder: 'Bilbila (09...)',
      verifyingBtn: 'Mirkaneessaa jira...',
      verifyAndApproveDepositBtn: '✅ Mirkaneessi & Deposit Raggaasisi',
      verifyAndCreditBtn: '✅ Taphataaf Mirkaneessi & Galii Godhi',
      recentLogsTitle: (n) => `📋 Ergaawwan Webhook SMS Dhihoo (${n})`,
      filterUnclaimed: 'Mirkaneessa Kan Eegan',
      filterVerified: 'Kan Mirkanaaʼan',
      searchPlaceholder: 'Ref / Bilbila / Baankii...',
      receiptsCount: (n) => `Nagaheewwan: ${n}`,
      noLogsYet: 'Ammatti Webhook SMS galmaaʼe hin jiru.',
      noFilteredLogs: 'Kana keessatti Webhook SMS hin argamne.',
      playerLabel: '👤 Taphataa:',
      matchDepositVerifyBtn: '✅ Deposit Waliin Mirkaneessi',
      verifyCreditBtn: '✅ Mirkaneessi & Galii Godhi',
    },
    renderCloud: {
      title: 'Bulchiinsa Sarvara Render.com Cloud',
      subtitle: 'Qindaaʼina guutuu Sun Bingo Render Cloud irratti 24/7 hojjechuuf',
      openDashboardBtn: 'Gara Render Dashboard Deemi ➔',
      connectedAccount: 'Herrega Wal Qabate',
      serviceName: 'Maqaa Tajaajilaa',
      pgDbLabel: 'Kuusaa Deetaa PostgreSQL',
      pgConnected: (n) => `✓ Wal Qabateera (${n} waaletii)`,
      pgConnecting: '⚠️ Wal qunnamaa jira...',
      pgMissing: '❌ DATABASE_URL Hin Jiru',
      backupWalletsBtn: 'Waaletii Backup Buufadhu (.json)',
      restoreBackupBtn: 'Backup Deebisi (Restore)',
      deployHookTitle: '⚡ Render Auto-Deploy Hook',
      deployHookSub: 'Render Dashboard irraa Deploy Hook URL galchuun olkaaʼaa.',
      hookReady: '✓ Hook Qophiidha',
      hookNotConnected: 'Hin Qabamne',
      saveHookBtn: 'Hook Olkaaʼi',
      triggerDeployBtn: 'Amma Auto-Deploy Godhi',
      deployingBtn: 'Jalqabaa jira...',
      buildStartTitle: 'Qindaaʼina Render Build & Start',
      envVarsTitle: 'Jijjiiramoota Render Environment',
      copyAllEnvBtn: 'Env Hunda Garagalchi',
      gitPushTitle: '🚀 1-Click GitHub Git Push',
      gitPushSub: 'GitHub Repository Link fi Token galchuun kallattiin git push godhaa.',
      gitRepoLabel: 'GitHub Repository URL:',
      gitPatLabel: 'GitHub Personal Access Token (PAT):',
      gitPushBtn: '🚀 Amma Gara GitHub Push Godhi',
      gitPushingBtn: 'Gara GitHub ergamaa jira...',
      downloadFullZipBtn: 'ZIP Guutuu Buufadhu',
      guideTitle: '📋 Tarkaanfii 5n Qajeelfama Render:',
      guideSteps: [
        'Gara dashboard.render.com seenaa.',
        '"New +" ➔ "Web Service" cuqaasuun GitHub Repository filadhaa.',
        'Name irratti sun-bingo, Runtime irratti Node filadhaa.',
        'Build & Start commands fi Environment Variables galchaa.',
        '"Create Web Service" cuqaasaa; daqiiqaa 2 keessatti hojii jalqaba.',
      ],
    },
    broadcast: {
      autoTitle: '🔔 Toʼannoo Beeksisa Jalqabbii Taphaa Ofumaan',
      autoSub: 'Taphni haaraan yommuu jalqabu Appii fi Telegram irratti ofumaan ergaa erga.',
      onLabel: 'ON (Ni Ergama)',
      offLabel: 'OFF (Dhaabate)',
      formTitle: '📢 Ergaa Ariifachiisaa Ergii (App + Telegram Broadcast)',
      formSub: 'Suuraa + barreeffama ykn barreeffama qofa Telegram fi Appii irratti erguu dandeessu.',
      targetLabel: 'Bakka Ergamu (Target)',
      targetAll: 'Taphattoota Hundaaf (All Users)',
      targetSpecific: 'Taphataa Dhuunfaaf (Bilbila ykn Telegram ID)',
      targetChannel: 'Telegram Channel / Group tiif',
      deliveryLabel: 'Haala Ergaa',
      deliveryTelegramOnly: '🤖 Telegram Bot Qofaan',
      deliveryBoth: '📢 Telegram Bot + Appii Irratti',
      specificUserLabel: 'Bilbila Taphataa ykn Telegram ID',
      specificUserPlaceholder: 'Fkn: 0911223344 ykn Telegram ID...',
      channelLabel: '📣 Telegram Channel / Group @username ykn ID',
      channelTip: 'Botiin keessan Channel/Group san keessatti Admin taʼuu qaba.',
      addImageLabel: '🖼️ Suuraa Dabali (Dirqama miti)',
      imageUrlPlaceholder: 'Link Suuraa (https://...) ykn cinaarraa filadhu',
      pickImageBtn: 'Suuraa Filadhu',
      previewLabel: 'Ilaalcha Duraa Telegram',
      titleOptionalLabel: 'Mata-duree (Dirqama miti)',
      titleOptionalPlaceholder: 'Fkn: ☀️ Beeksisa Addaa Sun Games',
      messageLabel: 'Ergaa / Barreeffama',
      messagePlaceholder: 'Ergaa dabarsitan asitti barreessaa...',
      sendingBtn: 'Ergamaa jira...',
      sendPhotoPostBtn: '🖼️ Telegram Irratti (Suuraa + Barreeffama) Ergii',
      sendBroadcastBtn: '📢 App fi Telegram Irratti Ergii',
    },
    agents: {
      securityTitle: '🛡️ Eegumsa Bulchaa Ejentii (Nageenyi Olaanaan Cufamaadha)',
      securityDesc:
        'Asitti ejentoota biroof hayyama barbaaddaniin herrega addaa uumuu dandeessu. Ejentoonni Password/PIN olaanaa, Settings, Boonasii, Webhook Secret, Render Cloud fi Bot Token hin argan.',
      webUrlTitle: '🌐 Teessoo Weebii Seensa Ejentootaa (Agent Login Web URL)',
      currentUrlLabel: 'Linkii Ammaa:',
      liveUrlLabel: 'Linkii Live Olaanaa:',
      webUrlHint: 'Ejentiin linkii armaan olii Browser dhaan banuun Username & Password ykn PIN kennamedhaan seena.',
      createTitle: '➕ Bulchaa Ejentii Haaraa Uumi',
      displayNameLabel: 'Maqaa Ejentii:',
      displayNamePlaceholder: 'Fkn: Abebe Agent',
      usernameLabel: 'Maqaa Fayyadamaa (Username):',
      usernamePlaceholder: 'Fkn: abebe01',
      passwordLabel: 'Jecha Iccitii (Password):',
      passwordPlaceholder: 'Yoo xiqqaate qubee 4',
      pinLabel: 'PIN Ariifataa (Dirqama miti):',
      pinPlaceholder: 'Dirqama miti (Fkn 4545)',
      allowedPermsLabel: 'Hojiiwwan Hayyamaman (Permissions):',
      permDeposits: '💵 Galii Mirkaneessuu / Kaashii',
      permWithdrawals: '💸 Baasii Mirkaneessuu',
      permBanks: '🏦 Herrega Baankii Dhuunfaa',
      permWebhook: '📱 Webhook Ilaaluu fi Mirkaneessuu',
      permUsers: '👥 Taphattoota Bulchuu',
      permGames: '🎮 Taphoota Toʼachuu',
      permBroadcast: '📢 Ergaa Erguu',
      permBanners: '🖼️ Beeksisa Baanarii',
      creatingBtn: 'Uumamaa jira...',
      createAgentBtn: 'Bulchaa Ejentii Uumi',
      listTitle: (n) => `Ejentoota Galmaaʼan (${n})`,
      emptyAgents: 'Bulchaan ejentii uumame ammaaf hin jiru.',
      pinActiveBadge: '📌 PIN Hojjetaa Jira',
      lastLoginPrefix: 'Yeroo dhumaa seene:',
      copyLinkBtn: 'Link Garagalchi',
      disableBtn: 'Dhorki',
      enableBtn: 'Hayyami',
      newPassPlaceholder: 'Password Haaraa (Dirqama miti)',
      newPinPlaceholder: 'PIN Haaraa (Dirqama miti)',
      saveEditBtn: 'Jijjiirama Olkaaʼi',
      shortPermDeposits: 'Galii',
      shortPermWithdrawals: 'Baasii',
      shortPermBanks: 'Baankii Dhuunfaa',
      shortPermWebhook: 'Webhook',
      shortPermUsers: 'Taphattoota',
      shortPermGames: 'Taphoota',
      shortPermBroadcast: 'Ergaa',
      shortPermBanners: 'Beeksisa',
    },
    settings: {
      tgBotTitle: '🤖 Wal Qunnamsiisaa Telegram Bot (@BotFather Token)',
      tgConnected: (b) => `🟢 Wal Qabateera: @${b}`,
      tgNotConnected: '🔴 Hin Qabamne (Token Galchaa)',
      tgStatusPrefix: '⚠️ Haala Telegram:',
      connectBotBtn: 'Bot Qunnamsiisi',
      disconnectBotBtn: 'Bot Addaan Kuti',
      securityTitle: '🔒 Jijjiirraa Username, Password fi PIN Bulchaa',
      securitySub: 'Password ykn PIN ammaa galchuun Username, Password fi PIN haaraa jijjiiruu dandeessu.',
      currentCredLabel: 'PIN ykn Password Ammaa (Dirqama):',
      newUsernameLabel: 'Username Haaraa (Dirqama miti):',
      newUsernamePlaceholder: 'Username haaraa...',
      newPasswordLabel: 'Password Haaraa (Dirqama miti):',
      newPinLabel: 'PIN Haaraa (Dirqama miti):',
      changeCredBtn: '🔒 Password & PIN Jijjiiri',
      renderCronTitle: '🌐 Render.com & GitHub + Cron-Job',
      renderCronSub: 'Sarvariin Render.com irratti 24/7 akka hin rafne Keep-Alive Ping',
      connectedReadyBadge: 'Qophii fi Wal Qabate',
      renderUrlLabel: 'URL Weebsaayitii Render:',
      pingingBtn: 'Qorachaa jira...',
      testPingBtn: 'Yaalii Ping Kallattii',
      cronGuideTitle: 'Filannoowwan Cron-Job Render 24/7 Damaqsuuf:',
      cronUrlLabel: '1. URL Cron-Job.org:',
      copyUrlBtn: 'URL Garagalchi',
      cronDesc: 'cron-job.org ykn UptimeRobot irratti URL kana daqiiqaa 5 ykn 10tti akka waamu godhaa.',
      ghActionsTitle: '2. GitHub Actions Cron Ofumaan:',
      ghActionsDesc: 'Pirojekticha keessatti .github/workflows/render-keepalive.yml qophaaʼeera.',
    },
  },

  en: {
    langName: 'English',
    langOptions: LANG_OPTIONS,
    common: {
      refresh: 'Refresh',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      copy: 'Copy',
      copied: 'Copied',
      close: 'Close',
      hide: 'Hide',
      show: 'Show',
      all: 'All',
      pending: 'Pending',
      approved: 'Approved',
      rejected: 'Rejected',
      approve: 'Approve',
      reject: 'Reject',
      active: 'Active',
      hidden: 'Hidden',
      disabled: 'Disabled',
      search: 'Search...',
      birr: 'ETB',
      online: 'Online',
      offline: 'Offline',
      yesDelete: 'Yes, Delete',
      cancelShort: 'Cancel',
      loading: 'Loading...',
      saving: 'Saving...',
      syncedToast: '✓ Synced with server!',
      serverConnError: '❌ Unable to connect to the server.',
    },
    hub: {
      superAdminTitle: 'Admin Control Center',
      superAdminSubtitle: 'Manage banks, users, ads, transactions, game visibility, and live rooms.',
      agentTitle: (name) => `Agent Admin Panel — ${name}`,
      agentSubtitle: 'Assigned permissions only — main security and system settings are locked.',
    },
    loginModal: {
      title: 'Admin & Agent Sign In',
      subtitle: 'Super Admin or Authorized Agent Dashboard Access',
      setupTitle: 'Initial Super Admin Setup',
      setupSubtitle: 'Create your own Super Admin username, password, and optional PIN before first use.',
      setupPinOptionalLabel: 'Quick PIN (optional — min 4 chars):',
      setupSubmitBtn: 'Create Admin & Sign In',
      errSetupShort: 'Username must be at least 3 chars and password at least 4 chars!',
      loggedInAsAgent: (name) => `Signed in as Agent (${name})!`,
      loggedInAsSuperAdmin: 'Currently signed in as Super Admin!',
      goToPanel: 'Go to Admin Panel ➔',
      lockAndExit: 'Lock & Exit',
      quickPinTab: 'Quick PIN',
      userPassTab: 'Username & Password',
      usernameLabel: 'Username:',
      usernamePlaceholder: 'Enter username',
      pinLabel: 'Admin Secret PIN:',
      passwordLabel: 'Password:',
      verifyAndSignIn: 'Verify & Sign In',
      verifying: 'Verifying...',
      errEmptyCred: 'Please enter your Admin PIN or Password!',
      errEmptyUser: 'Please enter a username!',
      errInvalidCred: 'Invalid Admin username, PIN, or password!',
    },
    panelLogin: {
      title: 'Admin Panel Sign In',
      subtitle: 'Enter your Username and Password or PIN to access the Sun Bingo Admin Dashboard.',
      setupTitle: 'Initial Super Admin Setup',
      setupSubtitle: 'No Super Admin credentials are configured yet. Set your own username and password below.',
      setupPinOptionalLabel: 'Quick PIN (optional — min 4 chars):',
      setupSubmitBtn: 'Create Admin & Sign In',
      errSetupShort: 'Username must be at least 3 chars and password at least 4 chars!',
      usernameLabel: 'Username:',
      usernamePlaceholder: 'Enter username',
      passPinLabel: 'Password / PIN:',
      signInBtn: 'Sign In to Dashboard',
      verifying: 'Verifying...',
      errEmpty: 'Please enter both username and password / PIN!',
      errInvalid: 'Invalid username, password, or PIN!',
    },
    header: {
      agentTitle: (name) => `🛡️ Agent Admin — ${name}`,
      superAdminTitle: 'SUN GAMES Admin Control Center',
      agentAccessBadge: 'Agent Access',
      agentSubtitle: 'Authorized tasks only — main security and system settings are locked',
      superAdminSubtitle: 'Fast Bingo • Liyu Bingo • Keno • Rummy',
      lockTitle: 'Lock Admin',
      lockShort: 'Lock',
      logout: 'Logout',
      selectLanguage: 'Select Language',
    },
    tabs: {
      overview: 'Overview',
      game_control: 'Game Control',
      banners: 'Ads & Banners',
      banks: 'Bank Accounts',
      users: 'Users',
      bonuses: 'Bonuses & Limits',
      deposits: 'Deposits',
      withdrawals: 'Withdrawals',
      transactions: 'Transactions',
      sms_webhook: '📱 SMS Webhook',
      render_cloud: '🚀 Render Cloud',
      broadcast: 'Broadcast',
      agents: '👥 Agents',
      settings: 'Settings',
    },
    overview: {
      pgDisconnected: (err) => `⚠️ PostgreSQL connection failed (${err})`,
      pgMissingUrl: '⚠️ PostgreSQL DATABASE_URL not found',
      pgWarningDesc:
        'Without a database connection, deposits, wallets, and Telegram Bots may reset on deploy/restart. Configure DATABASE_URL in Render Environment.',
      fixRenderDbBtn: '🚀 Fix Render / DB',
      botDisconnected: '🤖 Telegram Bot Disconnected (0 Active Bots)',
      botWarningDesc:
        'Connect your Bot Token in Settings so Telegram deposit and withdrawal requests arrive in Admin.',
      connectBotBtn: '⚙️ Connect Bot',
      onlinePlayersTitle: (n) => `Online Players Now (${n})`,
      onlinePlayersSub: 'Who is online, session start time, and active duration',
      viewAllInUsers: 'View all in Users →',
      noOnlinePlayers: 'No tracked online players right now.',
      joinedAt: 'Joined at:',
      lastSeenAt: 'Last seen:',
      hoursUnit: 'hr',
      minsUnit: 'min',
      secsUnit: 'sec',
      gameFast: '⚡ Fast Bingo',
      gameRegular: '✨ Liyu Bingo',
      gameKeno: '🎰 Fast Keno',
      gameRamino: '🃏 Rummy',
      gameHome: '🏠 Home',
      totalUsers: 'Total Users',
      totalProfit: 'Total System Profit',
      totalDeposits: 'Total Deposits (Approved)',
      totalWithdrawals: 'Total Withdrawals (Approved)',
      pendingCount: (n) => `${n} Pending`,
      revenueTrendTitle: '30-Day Daily Revenue Trends',
      revenueTrendSub: 'Daily net revenue, deposits, and withdrawals over the past 30 days',
      net30Days: '30-Day Net Profit:',
      avgPerDay: 'Daily Average:',
      chartNetRevenue: 'Net Revenue',
      chartDeposits: 'Deposits',
      chartWithdrawals: 'Withdrawals',
      chartNoData: 'No revenue data available',
      recentGamesTitle: 'Recent Games',
      liveRoomsLink: 'Live Rooms →',
      noRecentGames: 'No completed games yet.',
      gameWord: 'Game #',
      roomWord: 'Room',
      winnerLabel: 'Winner:',
      cartelaWord: 'Cartela #',
      ballsWord: 'balls',
      agentStatusTitle: 'Your Agent Status & Financial Summary',
      activeStatusBadge: 'Active Agent',
      agentNetBalance: 'Your Net Cashflow (Balance)',
      agentTotalDeposits: 'Your Approved Deposits',
      agentTotalWithdrawals: 'Your Approved Withdrawals',
      todayLabel: 'Today',
      approvedShort: 'Approved',
      rejectedShort: 'Rejected',
      myBanksCount: 'Your Banks',
      addBankBtn: 'Manage Banks',
      agentPlayerLinkLabel: 'Your Agent Player Link (Prioritizes Your Bank):',
      agentPlayerLinkHint: 'Players opening this link see your bank first and their deposits/withdrawals route to your dashboard.',
      agentChartSub: 'Daily deposits and withdrawals from your own Agent transactions over 30 days',
    },
    gameControl: {
      visibilityTitle: '👁️ Game Visibility Control',
      visibilitySub: 'Hide or show any game on the player Home Hub during maintenance.',
      frontAdsLabel: (on) => `Front Ads: ${on ? 'ON (Visible)' : 'OFF (Hidden)'}`,
      visibleBadge: 'Visible',
      hiddenBadge: 'Hidden',
      hideBtn: 'Hide',
      showBtn: 'Show',
      fastSub: '10 / 20 / 50 / 100 ETB',
      regularSub: (c) => `Stake, Prize & ${c} Rules`,
      kenoSub: (c) => `${c} players`,
      raminoSub: (c) => `${c} Private Rooms`,
      kenoTitle: '🎱 Keno Admin Control',
      kenoDesc: 'Manage Keno round speed, timer, and pause/resume controls.',
      kenoPaused: '⏸️ PAUSED',
      kenoLive: '▶️ LIVE',
      kenoActivePlayers: 'Active Players',
      kenoTotalTickets: 'Total Tickets',
      kenoTotalWagered: 'Total Wagered',
      kenoTotalPaid: 'Total Paid Out',
      resumeBtn: 'Resume',
      pauseBtn: 'Pause',
      resetRoundBtn: 'Reset Round',
      raminoTitle: '♠️ Rummy — Private Rooms Monitor',
      raminoDesc: 'Force start, reset, or close active Rummy private rooms.',
      raminoOnline: (n) => `🟢 ${n} Players Online`,
      noRaminoRooms: 'No active Private Rooms right now — rooms appear here when created.',
      hostLabel: 'Host:',
      playersLabel: 'Players',
      playingBadge: 'PLAYING',
      waitingBadge: 'WAITING',
      e2eeVoiceBadge: '🔒 E2EE Private Voice',
      forceStartBtn: 'Force Start',
      resetRoomBtn: 'Reset Room',
      closeRoomBtn: 'Close Room',
      raminoExportLabel: '📦 Rummy Full Export (for Render / GitHub / VPS):',
      fullProjectZip: 'Full Project ZIP (.zip)',
      liyuTitle: '👑 Liyu Bingo Stake, Prize & Timer Settings',
      liyuDesc: 'Set stake amount, prize pool, and registration countdown minutes.',
      openLiyuBoard: 'Open Liyu Bingo Board',
      view16Rules: 'View Game Rules',
      roundLabel: 'Round #',
      cartelasLabel: 'Cartelas:',
      stakeWord: 'Stake',
      derashWord: 'Prize',
      statusPaused: (b) => `⏸️ Paused (${b}/75)`,
      statusPlaying: (b) => `🟢 Playing (${b}/75)`,
      statusCountdown: (s) => `⏱️ Timer (${s}s)`,
      statusEnded: (w) => `🏁 Ended (${w} winners)`,
      statusReady: '⚪ Ready (New Round)',
      stakeInputLabel: '💵 Stake Amount (ETB):',
      prizeInputLabel: '🏆 Prize Pool (ETB):',
      minutesInputLabel: '⏱️ Countdown Minutes:',
      selectRuleLabel: '🎲 Select Winning Pattern:',
      rulePrefix: 'Rule #',
      patternsSectionLabel: 'Bingo Patterns & Rules by Category:',
      selectedRuleLabel: 'Active Pattern:',
      showLess: '(Show less)',
      showMore: '(Show more)',
      codesLabel: 'Codes:',
      saveRoundSettingsBtn: '💾 Save Stake, Prize & Minutes',
      startTimerBtn: (mins) => `⏱️ Start ${mins}-Min Timer`,
      startNewGameNowBtn: '🚀 Start New Game Now',
      fastRoomsTitle: '⚡ Fast Bingo Live Rooms (10 / 20 / 50 / 100 ETB)',
      playersCardsLabel: 'Players / Cards:',
      prizePoolLabel: 'Prize Pool (Pot):',
      systemProfitLabel: 'System Profit:',
      ballsDrawnLabel: 'Balls Drawn:',
      countdown15sBtn: '⚡ 15s Timer',
      playPauseBtn: 'Play / Pause',
      speedBlockerLiyu: 'Liyu Bingo Ball Speed & Cartela Blocker',
      speedBlockerFast: (tier) => `Ball Speed & Cartela Blocker (Room ${tier} ETB)`,
      playBtn: 'Play',
      nextBallBtn: 'Next Ball',
      restartBtn: 'Restart',
      cartelaPlaceholderFast: 'Cartela ID (1 - 500)',
      cartelaPlaceholderReg: 'Cartela ID',
      blockCartelaBtn: 'Block Cartela',
      boardMsgLabel: '📢 Live Board Announcement (visible in Show More):',
      boardMsgPlaceholder: 'e.g. Welcome! Special bonus round active today...',
      postBoardMsgBtn: 'Post Message',
      clearBtn: 'Clear',
      activeBoardMsgPrefix: '✅ Current Show More message:',
      over20BonusLabel: '🎁 Free Bonus Cartelas for >20 Cards (0 – 30):',
      setOver20BonusBtn: 'Set Bonus Cartelas',
      manualApprovalTitle: 'Admin Manual Bingo Approval',
      manualApprovalDesc:
        'Enter a cartela ID to manually verify and award a winning claim:',
      cartelaNumPlaceholder: 'Cartela ID (e.g. 12)...',
      approveWinBtn: '🏆 Approve & Award Winner',
      pendingClaimsTitle: (n) => `📋 Pending Bingo Claims (${n})`,
      pendingClaimsHint: 'Please review and approve',
      patternCompleteBadge: 'Pattern Complete',
      approveAndAwardBtn: '✅ Approve & Award',
      blockedCartelasTitle: (n) => `Blocked Cartelas (${n}):`,
      unblockTitle: 'Unblock cartela',
      approveShort: 'Approve',
      statusStarting: (s) => `STARTING (${s}s)`,
    },
    banners: {
      frontAdsTitle: 'Front Home Page Ads',
      frontAdsOnDesc: 'Front page banners are currently visible to players. Click to hide.',
      frontAdsOffDesc: 'Front page banners are currently hidden from players.',
      turnAdsOffBtn: '🚫 Turn Ads OFF (Hide)',
      turnAdsOnBtn: '👁️ Turn Ads ON (Show)',
      creatorTitle: 'Hero Banners & Ads Creator',
      creatorSub: 'Write ad copy, upload images, or paste an image URL for the Home Page.',
      cancelEditBtn: '✕ Cancel Edit',
      badgeLabel: '🏷️ Badge Text:',
      badgePlaceholder: 'e.g. SUN GAMES Special',
      colorLabel: '🎨 Banner Theme Color:',
      colorEmerald: 'Emerald Green',
      colorBlue: 'Royal Blue',
      colorAmber: 'Amber Gold',
      colorRose: 'Rose Red',
      targetGameLabel: '🎮 Target Game on Tap:',
      targetNone: 'Banner Only (No Redirect)',
      ctaLabel: '🔘 Button CTA Text:',
      ctaPlaceholder: 'e.g. Play Now →',
      titleLabel: '✍️ Banner Title:',
      titlePlaceholder: 'e.g. Win up to 50,000 ETB on Sun Games!',
      subtitleLabel: '📝 Subtitle / Description:',
      subtitlePlaceholder: 'e.g. Free bonus cartelas when registering over 20 cards!',
      imageLabel: '🖼️ Banner Image (Upload or Paste URL):',
      imageUrlPlaceholder: 'Image URL (https://...) or choose file',
      chooseImageBtn: 'Choose Image',
      removeImageBtn: 'Remove Image',
      translationsSummary: '🌐 Optional Translations (EN / TI / OM) — auto-translated if blank',
      updateBannerBtn: '💾 Save Banner Changes',
      addBannerBtn: '📢 Publish New Banner',
      existingTitle: (n) => `Active Home Banners (${n})`,
      noBanners: 'No banners yet. Use the form above to add one.',
      activeLabel: 'Active (Visible)',
      hiddenLabel: 'Hidden',
    },
    banks: {
      agentNoticeTitle: '🏦 Your Agent Bank Accounts',
      agentNoticeDesc:
        'Add, edit, or hide your own bank or Telebirr accounts here for players to select in Deposit. Super Admin and other agents’ accounts remain locked.',
      editTitle: 'Edit Bank Account',
      addOwnTitle: 'Add My Bank Account',
      addTitle: 'Add Bank Account',
      subtitle: 'Accounts added here appear immediately in the player Wallet (Deposit & Withdraw).',
      shortNameLabel: 'Short Name (e.g. CBE, Telebirr, Awash):',
      shortNamePlaceholder: 'e.g. Awash or CBE Birr...',
      fullNameLabel: 'Full Bank Name:',
      fullNamePlaceholder: 'e.g. Awash Bank...',
      accountNumLabel: 'Account / Phone Number:',
      accountNumPlaceholder: 'e.g. 1000112964936 or 0942742684',
      holderLabel: 'Account Holder Name:',
      holderPlaceholder: 'e.g. Ezana Gebrehiwot...',
      badgeColorLabel: 'Badge Color:',
      saveBankBtn: 'Save Bank Changes',
      addBankBtn: '+ Add Bank Account',
      listTitle: (a, t) => `Active & Hidden Banks (${a} Active / ${t} Total)`,
      agentOwnerBadge: (name) => `👤 Agent (${name})`,
      superAdminOwnerBadge: '🏦 Super Admin',
      bankActiveBadge: '🟢 Active',
      bankHiddenBadge: '🔴 Hidden',
      holderPrefix: 'Holder:',
      lockedReadOnly: '🔒 Locked by Super Admin (Read Only)',
    },
    users: {
      title: (n) => `User Management (${n})`,
      searchPlaceholder: 'Search by name, phone, or ID...',
      onlineNowCount: (n) => `Online Now: ${n} players`,
      recentSeenCount: (n) => `(Recently seen: ${n})`,
      showAllBtn: 'Show All',
      onlineOnlyBtn: (n) => `🟢 Online Only (${n})`,
      filterAll: (n) => `All Users (${n})`,
      filterOnline: (n) => `🟢 Online Now (${n})`,
      filterWithBalance: (n) => `Users with Balance (${n})`,
      filterBlocked: (n) => `Blocked Users (${n})`,
      namePlaceholder: 'Name',
      phonePlaceholder: 'Phone (09...)',
      startBalPlaceholder: 'Starting Bal',
      addUserBtn: '+ Add User',
      sinceClock: (c) => `Since ${c}`,
      durationLabel: (d) => `Duration: ${d}`,
      bonusWord: 'Bonus',
      referredCountLabel: (n) => `👥 Referred: ${n}`,
      referralEarningsLabel: (a) => `💰 Referral Earnings: ${a} ETB`,
      codePrefix: 'Code:',
      amountPlaceholder: 'Amount...',
      unblockBtn: 'Unblock',
      blockBtn: 'Block',
    },
    bonuses: {
      title: 'Bonus & Limit Settings',
      over20Label: '🎁 Free Bonus Cartelas for >20 Cards',
      welcomeLabel: 'Welcome Bonus (ETB)',
      referralLabel: 'Referral Bonus (ETB)',
      depositBonusLabel: 'Deposit Bonus (% — Default 10%)',
      bonusOnBtn: '🟢 Bonus ON',
      bonusOffBtn: '🔴 Bonus OFF',
      minDepositLabel: 'Minimum Deposit Amount (ETB)',
      minWithdrawLabel: 'Minimum Withdrawal Amount (ETB)',
      jackpotPoolLabel: 'Current 5% Jackpot Pool (ETB)',
      fill1000Btn: 'Fill 1,000 ETB',
      saveChangesBtn: 'Save Changes',
    },
    deposits: {
      title: (n) => `Deposit Requests (${n})`,
      webhookOnBtn: '🟢 Webhook: ON (Auto)',
      webhookOffBtn: '🔴 Webhook: OFF (Manual)',
      smsWebhookBtn: '📱 SMS Webhook',
      manualWithdrawOn: '🔒 Manual Withdraw Approval: ON',
      autoWithdrawOn: '⚡ Auto-Withdraw: ON',
      cashTitle: 'Direct Cash Deposit to Player',
      cashSub: 'Instantly credit players who paid in cash in person',
      selectPlayerLabel: 'Select Player or Phone:',
      selectPlayerOption: (n) => `-- Select Player (${n}) --`,
      cashAmountLabel: 'Cash Amount (ETB):',
      cashNoteLabel: 'Receipt Note (Optional):',
      cashNotePlaceholder: 'Note or receipt number',
      submitCashBtn: '💵 Credit Cash Deposit',
      searchPlaceholder: 'Name, phone, or Ref No...',
      emptyList: 'No deposit requests match this filter.',
      cashMethodBadge: '💵 Cash',
      webhookProofBadge: (bank, amt) => `✅ Verified via SMS Webhook (${bank} • ${amt} ETB)`,
      receiptPhotoLabel: '📸 Telegram Receipt Screenshot',
      verifyAndApproveBtn: '✅ Verify via Webhook & Approve',
    },
    withdrawals: {
      title: (n) => `Withdrawal Requests (${n})`,
      searchPlaceholder: 'Name, phone, or account...',
      emptyList: 'No withdrawal requests match this filter.',
      accountPrefix: 'Account:',
    },
    transactions: {
      title: (n) => `Full Transaction History (${n})`,
      subtitle: 'Deposits, withdrawals, transfers, game winnings, and wagers',
      agentTitle: (n) => `Your Agent Transactions (${n})`,
      agentSubtitle: 'Deposits and withdrawals routed exclusively through your agent banks and account',
      ownerFilterAll: 'All Owners',
      ownerFilterMain: '🏦 Main House',
      agentBadgePrefix: '👤 Agent:',
      catDeposit: 'Deposits',
      catWithdraw: 'Withdrawals',
      catTransfer: 'Transfers',
      catWin: 'Winnings',
      catBet: 'Game Bets',
      allFilter: (n) => `All (${n})`,
      searchPlaceholder: 'Search by name, phone, recipient, Ref No, or method...',
      emptyList: 'No transactions found in this category.',
      transferTo: (p) => `Transfer → ${p}`,
    },
    smsWebhook: {
      agentTitle: 'Incoming Bank SMS Webhook Messages & Verification',
      superTitle: 'Bank SMS Webhook (0% Commission Auto-Verify)',
      statusOn: '🟢 WEBHOOK ON (Auto-Verify)',
      statusOff: '⏸️ WEBHOOK OFF (Manual Approval)',
      agentSub:
        'View incoming bank/Telebirr SMS webhook messages and verify against player deposits (main secret & config are locked)',
      superOnSub: 'Incoming Telebirr and bank SMS receipts auto-credit within 1 second',
      superOffSub: 'Webhook is paused — all deposits require manual Admin approval',
      turnOffBtn: '🔴 Turn Webhook OFF',
      turnOnBtn: '🟢 Turn Webhook ON',
      syncLogsBtn: 'Sync Logs',
      targetUrlLabel: '🔗 Webhook Target URL:',
      targetUrlHelp: 'Paste this URL into your Android SMS Forwarder app Target URL (POST).',
      secretLabel: '🔑 Secret Token / Header Key:',
      secretHelp: 'Configure x-webhook-secret in Headers or ?secret= query parameter.',
      setupGuideTitle: '📲 Connect Your Android Phone in 3 Easy Steps:',
      step1Title: 'Step 1: Install App',
      step1Desc: 'Install "SMS Forwarder" or "SMS to URL" on the Android phone receiving bank SMS.',
      step2Title: 'Step 2: Add Filter Rule',
      step2Desc: 'Add Sender Filter for 127, CBE, Telebirr, Abyssinia, 822.',
      step3Title: 'Step 3: Paste Webhook URL',
      step3Desc: 'Select Webhook (POST) and paste the URL above. Auto-deposits start immediately.',
      testTitle: '🧪 SMS Webhook Test Simulator',
      testSub: 'Paste a sample bank SMS below to test automatic parsing and approval:',
      senderLabel: 'Sender:',
      smsTextLabel: 'Bank SMS Text:',
      smsTextPlaceholder: 'Paste bank or Telebirr SMS here...',
      testingBtn: 'Testing...',
      runTestBtn: '🧪 Test & Auto-Approve SMS',
      unclaimedTitle: (n) => `📥 Unclaimed Webhook Receipts (${n})`,
      unclaimedSub: 'Select a player and verify/credit with 1 click',
      matchingPendingBadge: (name, phone) => `🔔 Matching Pending Deposit: ${name} (${phone})`,
      selectPlayerOpt: '-- Select Player --',
      phonePlaceholder: 'Phone (09...)',
      verifyingBtn: 'Verifying...',
      verifyAndApproveDepositBtn: '✅ Verify & Approve Deposit',
      verifyAndCreditBtn: '✅ Verify & Credit Player',
      recentLogsTitle: (n) => `📋 Recent Webhook SMS Logs (${n})`,
      filterUnclaimed: 'Unclaimed',
      filterVerified: 'Verified',
      searchPlaceholder: 'Ref / Phone / Bank...',
      receiptsCount: (n) => `Receipts: ${n}`,
      noLogsYet: 'No SMS webhook logs recorded yet.',
      noFilteredLogs: 'No SMS webhook logs match this filter.',
      playerLabel: '👤 Player:',
      matchDepositVerifyBtn: '✅ Match & Approve Deposit',
      verifyCreditBtn: '✅ Verify & Credit',
    },
    renderCloud: {
      title: 'Render.com Cloud Server Management',
      subtitle: 'Full 24/7 production setup for Sun Bingo on Render Cloud',
      openDashboardBtn: 'Open Render Dashboard ➔',
      connectedAccount: 'Connected Account',
      serviceName: 'Service Name',
      pgDbLabel: 'PostgreSQL Database',
      pgConnected: (n) => `✓ Connected (${n} wallets)`,
      pgConnecting: '⚠️ Connecting...',
      pgMissing: '❌ Missing DATABASE_URL',
      backupWalletsBtn: 'Download Wallets Backup (.json)',
      restoreBackupBtn: 'Restore Backup',
      deployHookTitle: '⚡ Render Auto-Deploy Hook',
      deployHookSub: 'Save your Render Deploy Hook URL for 1-click deployments.',
      hookReady: '✓ Hook Ready',
      hookNotConnected: 'Not Connected',
      saveHookBtn: 'Save Hook',
      triggerDeployBtn: 'Auto-Deploy Now',
      deployingBtn: 'Starting...',
      buildStartTitle: 'Render Build & Start Settings',
      envVarsTitle: 'Render Environment Variables',
      copyAllEnvBtn: 'Copy All Env Vars',
      gitPushTitle: '🚀 1-Click Automated GitHub Git Push',
      gitPushSub: 'Push directly to your GitHub repository to trigger a Render update.',
      gitRepoLabel: 'GitHub Repository URL:',
      gitPatLabel: 'GitHub Personal Access Token (PAT):',
      gitPushBtn: '🚀 Push to GitHub Now',
      gitPushingBtn: 'Pushing to GitHub...',
      downloadFullZipBtn: 'Download Full ZIP',
      guideTitle: '📋 5-Step Render Setup Guide:',
      guideSteps: [
        'Log into dashboard.render.com.',
        'Click "New +" ➔ "Web Service" and select your GitHub repository.',
        'Set Name to sun-bingo and Runtime to Node.',
        'Enter the Build & Start commands and Environment Variables above.',
        'Click "Create Web Service" — your server goes live in ~2 minutes.',
      ],
    },
    broadcast: {
      autoTitle: '🔔 Auto Game-Start Notification Controls',
      autoSub: 'Automatically notify players in-app and on Telegram when a new round starts.',
      onLabel: 'ON',
      offLabel: 'OFF',
      formTitle: '📢 App + Telegram Broadcast',
      formSub: 'Send text or photo + caption announcements to users, specific players, or Telegram channels.',
      targetLabel: 'Target',
      targetAll: 'All Users',
      targetSpecific: 'Specific User (Phone or Telegram ID)',
      targetChannel: 'Telegram Channel / Group',
      deliveryLabel: 'Delivery Mode',
      deliveryTelegramOnly: '🤖 Telegram Bot Only',
      deliveryBoth: '📢 Telegram Bot + In-App',
      specificUserLabel: 'Player Phone or Telegram Chat ID',
      specificUserPlaceholder: 'e.g. 0911223344 or Telegram ID...',
      channelLabel: '📣 Telegram Channel / Group @username or Chat ID',
      channelTip: 'Note: Your bot must be an Admin in that channel/group.',
      addImageLabel: '🖼️ Attach Image (Optional)',
      imageUrlPlaceholder: 'Image URL (https://...) or choose file',
      pickImageBtn: 'Choose Image',
      previewLabel: 'Telegram Post Preview',
      titleOptionalLabel: 'Title (Optional)',
      titleOptionalPlaceholder: 'e.g. ☀️ Sun Games Special Announcement',
      messageLabel: 'Message / Caption',
      messagePlaceholder: 'Type your announcement message here...',
      sendingBtn: 'Sending...',
      sendPhotoPostBtn: '🖼️ Post Photo + Text to Telegram',
      sendBroadcastBtn: '📢 Send Broadcast',
    },
    agents: {
      securityTitle: '🛡️ Strict Agent Security & System Lock',
      securityDesc:
        'Create separate Admin accounts for Agents with granular permissions. Agents can never view or modify main Admin Password/PIN, Settings, Bonuses, Webhook Secrets, Render Cloud, or Bot Tokens.',
      webUrlTitle: '🌐 Agent Login Web URL',
      currentUrlLabel: 'Current App Agent URL:',
      liveUrlLabel: 'Live Production Agent URL:',
      webUrlHint: 'Agents open this link in any browser and sign in with their Username & Password or PIN.',
      createTitle: '➕ Create New Agent Admin',
      displayNameLabel: 'Display Name:',
      displayNamePlaceholder: 'e.g. Abebe Agent',
      usernameLabel: 'Username:',
      usernamePlaceholder: 'e.g. abebe01',
      passwordLabel: 'Password:',
      passwordPlaceholder: 'Min 4 characters',
      pinLabel: 'Quick PIN (Optional):',
      pinPlaceholder: 'Optional (e.g. 4545)',
      allowedPermsLabel: 'Allowed Permissions:',
      permDeposits: '💵 Approve Deposits / Cash',
      permWithdrawals: '💸 Approve Withdrawals',
      permBanks: '🏦 Own Bank Accounts',
      permWebhook: '📱 View & Verify Webhook',
      permUsers: '👥 Manage Users',
      permGames: '🎮 Control Games',
      permBroadcast: '📢 Broadcast Messages',
      permBanners: '🖼️ Manage Ads / Banners',
      creatingBtn: 'Creating...',
      createAgentBtn: 'Create Agent Admin',
      listTitle: (n) => `Registered Agents (${n})`,
      emptyAgents: 'No Agent Admins created yet. Use the form above to create one.',
      pinActiveBadge: '📌 PIN Active',
      lastLoginPrefix: 'Last login:',
      copyLinkBtn: 'Copy Link',
      disableBtn: 'Disable',
      enableBtn: 'Enable',
      newPassPlaceholder: 'New Password (optional)',
      newPinPlaceholder: 'New PIN (optional)',
      saveEditBtn: 'Save Changes',
      shortPermDeposits: 'Deposits',
      shortPermWithdrawals: 'Withdrawals',
      shortPermBanks: 'Own Bank',
      shortPermWebhook: 'Webhook',
      shortPermUsers: 'Users',
      shortPermGames: 'Games',
      shortPermBroadcast: 'Broadcast',
      shortPermBanners: 'Banners',
    },
    settings: {
      tgBotTitle: '🤖 Telegram Bot Connection (@BotFather Token)',
      tgConnected: (b) => `🟢 Connected: @${b}`,
      tgNotConnected: '🔴 Not Connected (Enter Token)',
      tgStatusPrefix: '⚠️ Telegram Status:',
      connectBotBtn: 'Connect Bot',
      disconnectBotBtn: 'Disconnect Bot',
      securityTitle: '🔒 Change Admin Username, Password & PIN',
      securitySub: 'Enter your current Password or PIN to update Username, Password, or PIN.',
      currentCredLabel: 'Current PIN or Password (Required):',
      newUsernameLabel: 'New Username (Optional):',
      newUsernamePlaceholder: 'New username...',
      newPasswordLabel: 'New Password (Optional):',
      newPinLabel: 'New Secret PIN (Optional):',
      changeCredBtn: '🔒 Update Security',
      renderCronTitle: '🌐 Render.com & GitHub + Cron-Job Keep-Alive',
      renderCronSub: 'Keep your Render server awake 24/7 with periodic Cron pings',
      connectedReadyBadge: 'Connected & Ready',
      renderUrlLabel: 'Render Web Service URL:',
      pingingBtn: 'Testing...',
      testPingBtn: 'Test Live Ping',
      cronGuideTitle: '24/7 Keep-Alive Cron Options for Render:',
      cronUrlLabel: '1. Cron-Job.org Ping URL:',
      copyUrlBtn: 'Copy URL',
      cronDesc: 'Configure cron-job.org or UptimeRobot to call this URL every 5–10 minutes.',
      ghActionsTitle: '2. Automated GitHub Actions Cron:',
      ghActionsDesc: 'Configured in .github/workflows/render-keepalive.yml to ping Render automatically.',
    },
  },
};

export function getAdminTranslations(lang?: Language | string | null): AdminTranslationStrings {
  if (lang === 'ti' || lang === 'om' || lang === 'en' || lang === 'am') {
    return ADMIN_TRANSLATIONS[lang];
  }
  return ADMIN_TRANSLATIONS.am;
}
