// Comprehensive Test Suite for Social Media Feed Blocker
// This file helps validate that all blocking features work correctly

class FeedBlockerTester {
  constructor() {
    this.testResults = {
      linkedin: {},
      youtube: {},
      twitter: {},
      reddit: {},
      instagram: {},
    };
  }

  // Test LinkedIn blocking functionality
  testLinkedIn() {
    console.log("🧪 Testing LinkedIn blocking...");

    const tests = {
      homeFeedElements: [
        ".feed-shared-update-v2",
        ".occludable-update",
        ".feed-shared-news-article",
        ".feed-shared-article",
        ".feed-shared-video",
        '[data-urn*="urn:li:activity"]',
      ],
      newsFeedElements: [
        ".news-module",
        '[data-test-id="news-module"]',
        ".ad-banner-container",
        ".linkedin-news",
      ],
      essentialElements: [
        ".share-creation-state",
        ".global-nav",
        ".scaffold-layout__header",
        ".identity-outlet",
      ],
    };

    // Test home feed blocking
    tests.homeFeedElements.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      this.testResults.linkedin[`homeFeed_${selector}`] = {
        found: elements.length,
        hidden: Array.from(elements).filter(
          (el) =>
            el.style.display === "none" ||
            el.classList.contains("feed-blocker-hidden")
        ).length,
      };
    });

    // Test news feed blocking
    tests.newsFeedElements.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      this.testResults.linkedin[`newsFeed_${selector}`] = {
        found: elements.length,
        hidden: Array.from(elements).filter(
          (el) =>
            el.style.display === "none" ||
            el.classList.contains("feed-blocker-hidden")
        ).length,
      };
    });

    // Test essential elements preservation
    tests.essentialElements.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      this.testResults.linkedin[`essential_${selector}`] = {
        found: elements.length,
        visible: Array.from(elements).filter(
          (el) =>
            el.style.display !== "none" &&
            !el.classList.contains("feed-blocker-hidden")
        ).length,
      };
    });

    console.log("LinkedIn test results:", this.testResults.linkedin);
  }

  // Test YouTube blocking functionality
  testYouTube() {
    console.log("🧪 Testing YouTube blocking...");

    const tests = {
      shortsElements: [
        "ytd-reel-shelf-renderer",
        '[aria-label*="Shorts"]',
        'a[href*="/shorts/"]',
      ],
      homeFeedElements: ["ytd-rich-item-renderer", "ytd-video-renderer"],
      sidebarElements: [
        "#related",
        "ytd-watch-next-secondary-results-renderer",
        "#secondary",
      ],
      endScreenElements: [
        ".ytp-endscreen-content",
        ".ytp-ce-element",
        "ytd-compact-autoplay-renderer",
      ],
      commentElements: [
        "#comments",
        "ytd-comments",
        "ytd-comment-thread-renderer",
      ],
    };

    Object.keys(tests).forEach((category) => {
      tests[category].forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        this.testResults.youtube[`${category}_${selector}`] = {
          found: elements.length,
          hidden: Array.from(elements).filter(
            (el) =>
              el.style.display === "none" ||
              el.classList.contains("feed-blocker-hidden")
          ).length,
        };
      });
    });

    console.log("YouTube test results:", this.testResults.youtube);
  }

  // Test Twitter/X blocking functionality
  testTwitter() {
    console.log("🧪 Testing Twitter/X blocking...");

    const tests = {
      forYouElements: [
        '[data-testid="tweet"]',
        '[aria-label="Timeline: Your Home Timeline"]',
      ],
      trendingElements: ['[data-testid="trend"]', '[aria-label*="Trending"]'],
      suggestedElements: [
        '[data-testid="UserCell"]',
        '[aria-label*="Who to follow"]',
      ],
      mediaElements: [
        '[data-testid="tweetPhoto"]',
        '[data-testid="videoPlayer"]',
      ],
    };

    Object.keys(tests).forEach((category) => {
      tests[category].forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        this.testResults.twitter[`${category}_${selector}`] = {
          found: elements.length,
          hidden: Array.from(elements).filter(
            (el) =>
              el.style.display === "none" ||
              el.classList.contains("feed-blocker-hidden")
          ).length,
        };
      });
    });

    console.log("Twitter test results:", this.testResults.twitter);
  }

  // Test Reddit blocking functionality
  testReddit() {
    console.log("🧪 Testing Reddit blocking...");

    const tests = {
      feedElements: [
        ".Post",
        '[data-testid="post-container"]',
        ".thing",
        "shreddit-post",
      ],
      commentElements: [
        ".Comment",
        ".comment",
        '[data-testid="comment"]',
        "shreddit-comment",
      ],
    };

    Object.keys(tests).forEach((category) => {
      tests[category].forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        this.testResults.reddit[`${category}_${selector}`] = {
          found: elements.length,
          hidden: Array.from(elements).filter(
            (el) =>
              el.style.display === "none" ||
              el.classList.contains("feed-blocker-hidden")
          ).length,
        };
      });
    });

    console.log("Reddit test results:", this.testResults.reddit);
  }

  // Test Instagram blocking functionality
  testInstagram() {
    console.log("🧪 Testing Instagram blocking...");

    const tests = {
      reelsElements: ['a[href*="/reels/"]', '[aria-label*="Reels"]'],
      exploreElements: ['main[role="main"] article', "section article"],
      suggestedElements: [
        '[data-testid="suggested-post-label"]',
        ".suggested-post",
      ],
      followCountElements: ['a[href*="/followers/"]', 'a[href*="/following/"]'],
    };

    Object.keys(tests).forEach((category) => {
      tests[category].forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        this.testResults.instagram[`${category}_${selector}`] = {
          found: elements.length,
          hidden: Array.from(elements).filter(
            (el) =>
              el.style.display === "none" ||
              el.style.visibility === "hidden" ||
              el.classList.contains("feed-blocker-hidden")
          ).length,
        };
      });
    });

    console.log("Instagram test results:", this.testResults.instagram);
  }

  // Run all tests based on current site
  runTests() {
    const hostname = window.location.hostname;
    console.log(`🚀 Running tests for ${hostname}`);

    if (hostname.includes("linkedin.com")) {
      this.testLinkedIn();
    } else if (hostname.includes("youtube.com")) {
      this.testYouTube();
    } else if (hostname.includes("twitter.com") || hostname.includes("x.com")) {
      this.testTwitter();
    } else if (hostname.includes("reddit.com")) {
      this.testReddit();
    } else if (hostname.includes("instagram.com")) {
      this.testInstagram();
    } else {
      console.log("❌ Not on a supported site for testing");
      return;
    }

    this.generateReport();
  }

  // Generate a comprehensive test report
  generateReport() {
    console.log("\n📊 COMPREHENSIVE TEST REPORT");
    console.log("============================");

    const currentSite = this.getCurrentSite();
    const results = this.testResults[currentSite];

    if (!results || Object.keys(results).length === 0) {
      console.log("❌ No test results available");
      return;
    }

    let totalTests = 0;
    let successfulHides = 0;
    let failedHides = 0;
    let preservedEssentials = 0;

    Object.keys(results).forEach((testKey) => {
      const result = results[testKey];
      totalTests++;

      console.log(`\n🔍 ${testKey}:`);
      console.log(`   Found: ${result.found} elements`);
      console.log(`   Hidden: ${result.hidden} elements`);

      if (testKey.includes("essential")) {
        console.log(`   Visible: ${result.visible} elements`);
        if (result.visible === result.found && result.found > 0) {
          console.log("   ✅ Essential elements preserved");
          preservedEssentials++;
        } else if (result.found === 0) {
          console.log("   ⚠️  No essential elements found");
        } else {
          console.log("   ❌ Some essential elements hidden");
        }
      } else {
        if (result.hidden === result.found && result.found > 0) {
          console.log("   ✅ All elements successfully hidden");
          successfulHides++;
        } else if (result.found === 0) {
          console.log("   ⚠️  No elements found to hide");
        } else {
          console.log("   ❌ Some elements not hidden");
          failedHides++;
        }
      }
    });

    console.log("\n📈 SUMMARY:");
    console.log(`Total tests run: ${totalTests}`);
    console.log(`Successful hides: ${successfulHides}`);
    console.log(`Failed hides: ${failedHides}`);
    console.log(`Preserved essentials: ${preservedEssentials}`);

    const successRate = (
      ((successfulHides + preservedEssentials) / totalTests) *
      100
    ).toFixed(1);
    console.log(`Overall success rate: ${successRate}%`);

    if (successRate >= 80) {
      console.log("🎉 Extension is working well!");
    } else if (successRate >= 60) {
      console.log("⚠️  Extension needs some improvements");
    } else {
      console.log("❌ Extension has significant issues");
    }
  }

  getCurrentSite() {
    const hostname = window.location.hostname;
    if (hostname.includes("linkedin.com")) return "linkedin";
    if (hostname.includes("youtube.com")) return "youtube";
    if (hostname.includes("twitter.com") || hostname.includes("x.com"))
      return "twitter";
    if (hostname.includes("reddit.com")) return "reddit";
    if (hostname.includes("instagram.com")) return "instagram";
    return null;
  }

  // Test storage functionality
  testStorage() {
    console.log("🧪 Testing storage functionality...");

    const testSettings = {
      linkedinHomeFeed: true,
      youtubeShorts: true,
      twitterForYou: true,
      redditFeed: true,
      instagramReels: true,
    };

    // Test saving
    chrome.storage.sync.set(testSettings, () => {
      console.log("✅ Settings saved successfully");

      // Test loading
      chrome.storage.sync.get(Object.keys(testSettings), (result) => {
        const allMatched = Object.keys(testSettings).every(
          (key) => result[key] === testSettings[key]
        );

        if (allMatched) {
          console.log("✅ Settings loaded successfully");
        } else {
          console.log("❌ Settings loading failed");
        }
      });
    });
  }

  // Manual testing helper - logs what should be visible/hidden
  logCurrentState() {
    console.log("\n🔍 CURRENT STATE ANALYSIS");
    console.log("=========================");

    const site = this.getCurrentSite();
    if (!site) {
      console.log("❌ Not on a supported site");
      return;
    }

    console.log(`Current site: ${site}`);
    console.log(`Current URL: ${window.location.href}`);

    // Check what's currently hidden
    const hiddenElements = document.querySelectorAll(
      '.feed-blocker-hidden, [style*="display: none"]'
    );
    console.log(`Total hidden elements: ${hiddenElements.length}`);

    // Check body classes
    const bodyClasses = Array.from(document.body.classList).filter((cls) =>
      cls.startsWith("feed-blocker-")
    );
    console.log(`Active blocking classes: ${bodyClasses.join(", ")}`);

    // Site-specific analysis
    switch (site) {
      case "linkedin":
        this.analyzeLinkedIn();
        break;
      case "youtube":
        this.analyzeYouTube();
        break;
      case "twitter":
        this.analyzeTwitter();
        break;
      case "reddit":
        this.analyzeReddit();
        break;
      case "instagram":
        this.analyzeInstagram();
        break;
    }
  }

  analyzeLinkedIn() {
    const posts = document.querySelectorAll(".feed-shared-update-v2").length;
    const hiddenPosts = document.querySelectorAll(
      '.feed-shared-update-v2.feed-blocker-hidden, .feed-shared-update-v2[style*="display: none"]'
    ).length;
    const shareBox = document.querySelectorAll(".share-creation-state").length;

    console.log(`LinkedIn posts found: ${posts}`);
    console.log(`LinkedIn posts hidden: ${hiddenPosts}`);
    console.log(
      `Share creation box: ${shareBox > 0 ? "visible" : "not found"}`
    );
  }

  analyzeYouTube() {
    const videos = document.querySelectorAll("ytd-rich-item-renderer").length;
    const shorts = document.querySelectorAll("ytd-reel-shelf-renderer").length;
    const comments = document.querySelectorAll("#comments").length;

    console.log(`YouTube videos found: ${videos}`);
    console.log(`YouTube shorts found: ${shorts}`);
    console.log(`Comments section: ${comments > 0 ? "present" : "not found"}`);
  }

  analyzeTwitter() {
    const tweets = document.querySelectorAll('[data-testid="tweet"]').length;
    const trends = document.querySelectorAll('[data-testid="trend"]').length;
    const suggestions = document.querySelectorAll(
      '[data-testid="UserCell"]'
    ).length;

    console.log(`Tweets found: ${tweets}`);
    console.log(`Trending topics found: ${trends}`);
    console.log(`User suggestions found: ${suggestions}`);
  }

  analyzeReddit() {
    const posts = document.querySelectorAll(
      '.Post, [data-testid="post-container"]'
    ).length;
    const comments = document.querySelectorAll(
      '.Comment, [data-testid="comment"]'
    ).length;

    console.log(`Reddit posts found: ${posts}`);
    console.log(`Comments found: ${comments}`);
  }

  analyzeInstagram() {
    const reels = document.querySelectorAll('a[href*="/reels/"]').length;
    const posts = document.querySelectorAll("article").length;
    const followCounts = document.querySelectorAll(
      'a[href*="/followers/"], a[href*="/following/"]'
    ).length;

    console.log(`Reels links found: ${reels}`);
    console.log(`Posts found: ${posts}`);
    console.log(`Follow count elements found: ${followCounts}`);
  }
}

// Make tester available globally for manual testing
window.feedBlockerTester = new FeedBlockerTester();

// Auto-run tests if called directly
if (window.location.search.includes("test=auto")) {
  setTimeout(() => {
    window.feedBlockerTester.runTests();
  }, 2000);
}

console.log("🧪 Feed Blocker Tester loaded!");
console.log("Usage:");
console.log("  feedBlockerTester.runTests() - Run all tests for current site");
console.log("  feedBlockerTester.logCurrentState() - Analyze current state");
console.log("  feedBlockerTester.testStorage() - Test storage functionality");
console.log("  Or add ?test=auto to URL for automatic testing");
