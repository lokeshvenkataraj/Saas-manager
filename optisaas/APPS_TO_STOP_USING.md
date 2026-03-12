# Apps to Stop Using - Feature Documentation

## Overview
The **Apps to Stop Using** recommendation system identifies subscriptions with dangerously low usage rates and suggests immediate cancellation to save money. This is one of the most impactful cost-saving features in OptiSaaS.

---

## How It Works

### 1. Usage Analysis Algorithm

The system analyzes each subscription and calculates:

```
Usage Percentage = (Active Users / Total Licenses) × 100%
```

**Example:**
- **Slack**: 100 licenses, 95 active users = 95% utilization ✅
- **Figma**: 10 licenses, 2 active users = 20% utilization ⚠️
- **Adobe Creative Cloud**: 5 licenses, 0 active users = 0% utilization 🚨

### 2. Categorization

Apps are automatically placed into one of three categories:

#### 🚨 **STOP USING** (Usage < 20%)
- **Priority**: HIGH
- **Action**: Immediate cancellation recommended
- **Savings**: Annual cost saved by canceling
- **Example**: $120/month = $1,440/year in waste

#### 💛 **REDUCE SEATS** (Usage 20-50%, with unused licenses)
- **Priority**: MEDIUM
- **Action**: Downgrade plan to match actual usage
- **Savings**: Cost reduction by trimming licenses
- **Example**: Reduce from 10 to 5 seats, save $50/month

#### ⚠️ **OPTIMIZE LICENSES** (Usage < 50%, but some active use)
- **Priority**: LOW
- **Action**: Review with team, negotiate better pricing
- **Savings**: Various based on vendor negotiation

---

## Decision Metrics

### High Priority Criteria (RED - STOP USING)
✅ Usage percentage **< 20%**
✅ Annual savings **> $500**
✅ App not critical to business

### Medium Priority Criteria (ORANGE - REDUCE)
✅ Usage **20-50%**
✅ Unused licenses exist
✅ Savings **> $100/month**

### Lower Priority (BLUE - DOWNGRADE)
✅ Usage **21-50%**
✅ Some regular use detected
✅ Potential for negotiation or plan change

---

## Example Scenarios

### Scenario 1: Completely Unused App
```
App: Asana (Project Management)
Licenses: 10
Active Users: 0
Usage: 0%
Monthly Cost: $100
Annual Cost: $1,200

Recommendation: STOP USING
Reason: Your team isn't using this at all
Annual Savings: $1,200

Action:
☐ Contact vendor for cancellation
☐ Export any critical data
☐ Update team communication tools
```

### Scenario 2: Ghost Account (Paid but not used)
```
App: Miro (Digital Whiteboard)
Licenses: 15
Active Users: 1
Usage: 6.7%
Monthly Cost: $225
Annual Cost: $2,700

Recommendation: STOP USING
Reason: Only 1 person uses this out of 15 paid seats
Annual Savings: $2,700

Action:
☐ Ask if the 1 user really needs it
☐ If no, cancel and save $225/month
☐ If yes, downgrade to 3-5 licenses
```

### Scenario 3: Over-Licensed Tool
```
App: Canva Pro Teams
Licenses: 20
Active Users: 4
Usage: 20%
Monthly Cost: $360
Annual Cost: $4,320

Recommendation: REDUCE SEATS
Reason: 16 unused seats costing you money
Monthly Savings: $288 (if reduced to 5 seats)
Annual Savings: $3,456

Action:
☐ Downgrade from 20 to 5-8 licenses
☐ Keep extra seats for future growth
☐ Reduce annual spend by $3,456
```

### Scenario 4: Declining Adoption
```
App: Notion (Documentation)
Licenses: 25
Active Users: 10
Usage: 40%
Monthly Cost: $500
Annual Cost: $6,000

Recommendation: MONITOR & OPTIMIZE
Reason: Usage is declining, only 40% utilization
Potential Savings: Negotiate 3-5 month pause for $1,500-2,500

Action:
☐ Survey team on feature usage
☐ Run internal adoption campaign
☐ OR negotiate pause period
☐ OR negotiate annual discount for bulk usage
```

---

## Key Metrics Dashboard

When viewing recommendations, you'll see:

| Metric | What It Means | Action |
|--------|--------------|--------|
| **Usage Rate %** | Percentage of paid seats being used | Primary decision factor |
| **Active Users** | Count of people actually using the app | Validation metric |
| **Total Licenses** | Number of paid seats | Basis for downgrade options |
| **Monthly Cost** | Current monthly expense | Used to calculate savings |
| **Annual Savings** | Money wasted per year | Bottom line impact |
| **Utilization Bar** | Visual representation of usage | Quick visual assessment |

---

## How to Use This Feature

### Step 1: View Recommendations
1. Log in to OptiSaaS
2. Dashboard → **Recommendations**
3. Scroll to "**Apps to Stop Using**" section

### Step 2: Review High Priority Items
- Items with **🚨 HIGH PRIORITY** are wasting the most money
- These should be actioned first
- Largest annual savings marked in **RED**

### Step 3: Take Action

#### For Completely Unused Apps:
```
1. Confirm no one in company uses it
   □ Ask team leads
   □ Check last login date
   □ Review any ongoing projects

2. Export critical data (if any)
   □ Documents
   □ Projects
   □ Settings

3. Contact vendor for cancellation
   □ Check contract terms
   □ Ask about prorated refunds
   □ Confirm cancellation

4. Update team
   □ Announce deprecation
   □ Redirect to alternatives
   □ Update process documentation
```

#### For Low-Usage Apps:
```
1. Diagnose why adoption is low
   □ Lack of training?
   □ Better alternative available?
   □ Not suited for team's needs?

2. Choose:
   ☐ Training campaign (re-adopt)?
   ☐ Downgrade to match actual use?
   ☐ Cancel (better alt available)?

3. Execute chosen path
   □ Inform stakeholders
   □ Update processes
   □ Complete migration
```

---

## Benefits

### Financial Impact
- **Average savings**: $3,000-8,000/year for most companies
- **Quick wins**: Most low-usage apps identified within days
- **Compounding**: Monthly savings add up and grow

### Operational Impact
- **Simplified stack**: Fewer tools to manage and train on
- **Better focus**: Team uses fewer, but better-optimized tools
- **Faster onboarding**: New employees learn fewer platforms

### Strategic Impact
- **Vendor health**: Reallocate budget to high-value tools
- **Clear picture**: Understand what you actually use
- **Data-driven decisions**: Negotiate with vendors using real metrics

---

## Common Questions

**Q: What if we might want to use it later?**
A: Canceling doesn't lock you out. Most vendors let you re-subscribe anytime. The savings from 6 months of non-use could pay for that future period.

**Q: What about team resistance to change?**
A: Use audit logs to show non-usage. If genuinely needed, upgrade only to necessary license count.

**Q: How accurate are the usage metrics?**
A: Based on active user counts you input per subscription. Update these monthly for accuracy.

**Q: Should we negotiate first?**
A: Yes! Use low-usage data to negotiate annual discounts before canceling.

**Q: What if everyone uses it but via license sharing?**
A: You're still paying for licenses you don't need. Downgrade to actual license count.

---

## Implementation Strategy

### Week 1: Identify & Audit
- [ ] Review all "Apps to Stop Using"
- [ ] Confirm non-usage with teams
- [ ] Identify any hidden users

### Week 2: Prepare
- [ ] Export data if needed
- [ ] Identify replacements
- [ ] Prepare team communication

### Week 3: Implement
- [ ] Cancel unused apps
- [ ] Downgrade over-licensed tools
- [ ] Migrate teams to alternatives

### Week 4: Review & Optimize
- [ ] Track actual savings realized
- [ ] Update inventory
- [ ] Plan next round of optimizations

---

## Expected Results

**For a typical 25-50 person company:**
- Average wasted spend: $5,000-15,000/year on unused apps
- Potential recovery: 15-40% of total SaaS budget
- Timeline to savings: 2-4 weeks for quick wins

**For an enterprise (100+ person company):**
- Average wasted spend: $50,000-200,000/year
- Recovery potential: 20-50% through discipline
- Timeline: Ongoing management, quarterly reviews

---

## Integration with Other Features

### CSV Import
- Import subscriptions with accurate active user counts
- Recommendations become more accurate

### Audit Logs
- Track when decisions were made
- Monitor cost savings over time
- Reference for vendor negotiations

### Approvals
- Require approval to purchase replacements
- Ensure new tools justify cost vs alternatives

### Support Tickets
- Users request features → Data shows if widely used
- Track adoption concerns
- Manage transitions to replacement tools

---

## Tips & Best Practices

1. **Review Monthly**: Usage patterns change as teams evolve
2. **Communicate Early**: Warn teams 30 days before cancellation
3. **Keep Data**: Export before canceling, keep for 6 months
4. **Negotiate Hard**: Show vendors the low-usage data
5. **Track Savings**: Log actual $ saved for ROI reporting
6. **Share Insights**: Educate teams on SaaS ROI mindset
7. **Budget Smartly**: Reallocate savings to better tools

---

## Troubleshooting

**Q: Why doesn't my unused app show in recommendations?**
A: Update active user count in Inventory to 0 or very low number, then reload.

**Q: The usage percentage seems wrong?**
A: Check that total_licenses and active_users are accurate in Inventory view.

**Q: Can I manually adjust usage numbers?**
A: Yes! Edit each subscription in Inventory with real data.

---

## Next Steps

1. ✅ **Review this page** - Understand the concepts
2. ✅ **Go to Dashboard** → **Recommendations**
3. ✅ **Look at "Apps to Stop Using"** - See your opportunities
4. ✅ **Start with #1 highest savings** - Take action
5. ✅ **Track the savings** - Log in Audit Logs

**You could save thousands of dollars this month! 🎯**
