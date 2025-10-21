# Golden Triangle Trading Strategy - Pine Script

This Pine Script implements a comprehensive technical analysis strategy for identifying high-probability long entries based on the "Golden Triangle" setup, combining multiple technical indicators with external fundamental analysis.

## 🎯 Strategy Overview

The strategy uses a **multi-confirmation approach** to identify optimal long entry points:

### Core Technical Components (Automated in Pine Script)
1. **Moving Average Alignment** - Trend confirmation
2. **MACD Histogram** - Momentum timing
3. **Stochastic Slow** - Early warning system
4. **RSI** - Strength confirmation
5. **TTM Squeeze** - Volatility expansion signal

### External Analysis Required (Manual)
6. **Positioning Analysis** - GEX/DEX, put/call delta
7. **Order Flow** - Unusual institutional flows

## 📊 How to Install

1. Open TradingView
2. Click on "Pine Editor" at the bottom of the screen
3. Create a new script
4. Copy and paste the entire contents of `golden_triangle_strategy.pine`
5. Click "Save"
6. Click "Add to Chart"

## 🔍 Indicator Breakdown

### 1. Moving Average Alignment (Weekly Timeframe)
**What it shows:** Overall trend direction and strength

**Bullish Signal:** 21 MA > 50 MA > 200 MA > 330 MA (on weekly chart)

**Why it matters:** This alignment indicates a strong uptrend with increasing momentum. All time periods from short to long term are aligned bullishly.

**Visual:**
- Background turns light green when MAs are properly aligned
- Four colored lines represent each MA on the chart

### 2. MACD Histogram - "Winter Zone"
**What it shows:** Momentum direction and timing

**Bullish Signal:**
- MACD-H below zero (in "winter" zone)
- MACD-H rising (getting ready to cross)
- Avoid buying when MACD-H is already above zero (too many false signals)

**Why it matters:** Buying the crossover from below zero has historically higher success rates than buying when already positive.

**Strategy:** Wait for the MACD-H to be negative but rising, indicating momentum is building for a positive crossover.

### 3. Stochastic Slow (Leading Indicator)
**What it shows:** Bulls vs Bears closing strength

**Bullish Signal:** Stochastic breaks above 20 baseline

**Why it matters:** This indicator typically signals 1-3 days BEFORE the MACD-H crossover, giving you advance warning to prepare for entry.

**What it measures:** The power of bulls/bears to close price near the top/bottom of the range.

### 4. RSI (Relative Strength Index)
**What it shows:** Speed and strength of money flow

**Bullish Signal:**
- RSI above 50
- RSI rising

**Why it matters:** Shows that momentum is accelerating and money is flowing into the asset with increasing strength.

### 5. TTM Squeeze (Volatility Indicator)
**What it shows:** Volatility expansion using Bollinger Bands and Keltner Channels

**Perfect Signal:**
- TTM Squeeze fires positive (volatility expanding)
- Histogram turns light blue/green
- Happens while price is rising

**Why it matters:** When volatility expands during an uptrend, it often leads to explosive moves. This is the "all systems go" confirmation.

**How it works:**
- Bollinger Bands measure volatility
- Keltner Channels measure standard deviation from price
- When BB moves outside KC = volatility expansion

## 🎮 How to Use the Indicator

### Real-Time Status Table
Look at the **top-right corner** of your chart. You'll see a status table showing:

| Indicator | Status |
|-----------|--------|
| MA Alignment (W) | ✓ PASS / ✗ FAIL |
| MACD-H Winter | ✓ PASS / ✗ FAIL |
| Stochastic > 20 | ✓ PASS / ✗ FAIL |
| RSI > 50 Rising | ✓ PASS / ✗ FAIL |
| TTM Squeeze Fire | ✓ PASS / ✗ FAIL |
| **SETUP STATUS** | 🚀 PERFECT / ✓ READY / ⏳ WAIT |

### Entry Signals

**Green Triangle (Small)** = Core 4 conditions met (ready for entry)
- MA alignment ✓
- MACD-H condition ✓
- Stochastic condition ✓
- RSI condition ✓

**Bright Green Triangle (Large)** = PERFECT setup with all 5 conditions
- All core 4 conditions ✓
- TTM Squeeze firing ✓

### Setting Up Alerts

1. Click on the "Alerts" button in TradingView
2. Select "Golden Triangle Strategy - Long Setup"
3. Choose from available alert conditions:
   - **Core Setup Complete** - 4 core conditions met
   - **Perfect Setup (w/ TTM)** - All 5 conditions met
   - **MA Alignment Achieved** - MAs just aligned
   - **MACD-H Crossed Positive** - Momentum turning positive
   - **Stochastic Above 20** - Early warning signal

## 🔺 The Complete Golden Triangle Setup

The Pine Script handles the **TECHNICAL** leg of the triangle. You must manually verify the other two:

### 1. ✅ Technicals (Automated by Pine Script)
- Moving average alignment
- MACD-H in winter zone ready to cross
- Stochastic breaking above 20
- RSI above 50 and rising
- TTM Squeeze firing positive

### 2. 📊 Positioning (Manual - Check Externally)
**What to look for:**
- **Bullish call delta** ITM and OTM
- **Minimal put delta** ITM
- Market makers working FOR your trade
- Identify put walls as support levels

**Tools to use:**
- GEX (Gamma Exposure) analysis
- DEX (Delta Exposure) analysis
- Options flow platforms

**Red flags:**
- Heavy put delta ITM (MMs will suppress price)
- Put walls above current price (resistance)
- Deteriorating delta positioning

### 3. 💰 Order Flow (Manual - Check Externally)
**What to look for:**
- **Unusual bullish options flow**
- Large premium size (relative to normal volume)
- **Multiple days** of consistent bullish flow (best scenario)
- Institutional/whale activity

**Good signs:**
- Large call sweeps
- Aggressive call buying
- Put selling
- Consistent flow over 2-3+ days

**Red flags:**
- Large put buying
- Call selling
- Bearish flow patterns

## 📈 Trading Workflow

### Step 1: Screen for Opportunities
1. Look for stocks with **unusual bullish order flow** (use flow platforms)
2. Create a shortlist of these stocks

### Step 2: Check Technicals
1. Add the stock to TradingView with this indicator
2. Check if the stock is setting up (MAs aligning, approaching breakout)
3. Look for clear trend lines for breakout confirmation

### Step 3: Verify Positioning
1. Check GEX/DEX data
2. Verify delta positioning is supportive
3. Identify any put/call walls

### Step 4: Wait for Alignment
1. Monitor the status table in the indicator
2. Wait for "✓ READY" or "🚀 PERFECT" status
3. Confirm breakout (price closing above resistance or trend line)

### Step 5: Enter the Trade
When all three elements align:
- ✓ Technicals (indicator shows ready)
- ✓ Positioning (bullish delta)
- ✓ Order Flow (smart money entering)

**Enter the position**

### Step 6: Set Stop Loss
Place stop loss below the technical level that triggered entry:
- Below the breakout trend line
- Below VWAP
- Below key moving average (50 MA weekly)
- Below identified put wall support

**Use proper risk management - size appropriately**

## ⚙️ Customization Options

The indicator provides several customization options in the settings:

### Moving Averages
- **MA Type:** Choose between SMA or EMA
- **Show Moving Averages:** Toggle MA lines on/off
- **Colors:** Customize each MA color

### Indicator Parameters
- **MACD:** Adjust fast (12), slow (26), signal (9) lengths
- **Stochastic:** Adjust %K length (14), %D smoothing (3), threshold (20)
- **RSI:** Adjust length (14) and threshold (50)
- **TTM Squeeze:** Adjust Bollinger Bands and Keltner Channel parameters

### Visual Options
- **Show Entry Signals:** Toggle triangle markers
- **Show Condition Labels:** Toggle status table

## 📝 Important Notes

### Strengths
- **High probability** when all conditions align
- **Multiple confirmations** reduce false signals
- **Clear visual feedback** with status table
- **Automated alerts** so you don't miss opportunities

### Limitations
- **Not 100% accurate** - no strategy is
- **Market events** (Fed announcements, earnings, macro news) can override signals
- **Requires external analysis** - positioning and order flow must be checked separately
- **Lagging indicators** - MAs and MACD lag price action

### Best Practices
1. **Never trade on technicals alone** - always verify positioning and flow
2. **Size appropriately** - even golden triangle setups can fail
3. **Use stop losses** - protect your capital
4. **Be patient** - wait for all confirmations
5. **Check multiple timeframes** - ensure alignment across charts
6. **Monitor volume** - breakouts should come with increased volume

## 🎓 Example Trade Flow

1. **Discovery:** Unusual $2.4M call flow on GLD (external flow platform)
2. **Technical Check:** Open TradingView, add GLD, apply indicator
3. **Status:** Indicator shows "✓ READY" - MAs aligned, MACD rising in winter, Stochastic > 20, RSI > 50
4. **Positioning:** Check GEX/DEX - massive call delta, minimal puts
5. **Breakout:** GLD breaks above diagonal resistance with volume
6. **Entry:** All 3 elements aligned → Enter long position
7. **Stop:** Place stop below breakout trend line
8. **Management:** Monitor position, trail stop as price advances

## 🚨 When NOT to Trade

**Avoid entry even if technicals align when:**
- Heavy news/earnings upcoming
- Market experiencing high volatility
- Positioning deteriorates (puts accumulating)
- Bearish order flow emerges
- Breaking down below support
- Trading below major resistance without breakout confirmation

## 🔧 Troubleshooting

**"MAs won't align"**
- Ensure you're on weekly timeframe for MA check
- The indicator uses weekly MAs even on daily charts

**"No signals appearing"**
- Check that "Show Entry Signals" is enabled in settings
- Ensure conditions are actually being met (check status table)

**"Status table not showing"**
- Enable "Show Condition Labels" in settings
- Check that table isn't hidden behind chart elements

**"Too many signals"**
- Remember: technicals alone aren't enough
- Always verify positioning and order flow externally
- Only trade when all 3 golden triangle elements align

## 📚 Resources Needed for Complete Strategy

To fully implement this strategy, you'll need:

1. **TradingView** - For technical analysis (this indicator)
2. **Options Flow Platform** - For unusual order flow (e.g., FlowAlgo, BlackBox Stocks, etc.)
3. **GEX/DEX Analysis Tool** - For positioning data (e.g., SpotGamma, Tradytics, etc.)
4. **Real-time Data** - Ensure your TradingView subscription includes real-time data

## 🎯 Success Metrics

When all three elements of the golden triangle align, you're looking at an **A+ setup**:

- **1 element** = Gamble (avoid)
- **2 elements** = Possible trade (small size only)
- **3 elements** = Golden Triangle (high confidence, appropriate size)

## 📞 Support

This is a custom strategy implementation. For questions about:
- **Pine Script functionality:** Consult TradingView Pine Script documentation
- **Strategy methodology:** Review the detailed strategy principles in the original documentation
- **Indicator customization:** Modify the input parameters in the settings

---

## ⚖️ Disclaimer

This indicator is for educational purposes only. It does not constitute financial advice. Always do your own research and use proper risk management. Past performance does not guarantee future results. The creator of this indicator is not responsible for any trading losses incurred from using this tool.

**Remember:** Even the best setups can fail due to unforeseen events. Always trade with money you can afford to lose and never risk more than 1-2% of your portfolio on a single trade.

---

**Good luck and trade responsibly! 📈**
