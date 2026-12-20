require "minitest/autorun"

class CollaborationLineTest < Minitest::Test
  RESEARCH_INTERESTS = ["Efficient AI", "Diffusion Models", "MLLM", "World Models"].freeze

  def test_homepage_lists_availability_and_contact
    homepage = File.read("_pages/about.md")

    assert_equal 1, homepage.scan('class="opportunities-note"').length
    assert_includes homepage, "Fall 2027 PhD positions"
    assert_includes homepage, "industry opportunities"
    assert_includes homepage, "research collaborations"
    assert_includes homepage, 'href="mailto:yb0927@outlook.com"'
    refute_includes homepage, "Spring/Fall 2027"
  end

  def test_homepage_lists_current_research_interests
    homepage = File.read("_pages/about.md")

    interests = homepage[/<ul class="interests".*?<\/ul>/m]
    assert_equal RESEARCH_INTERESTS, interests.scan(/<li>(.*?)<\/li>/).flatten
    refute_includes homepage, "PEFT, AIGC, MLLM"
  end

  def test_homepage_lists_lv_lab_roles
    homepage = File.read("_pages/about.md")

    assert_includes homepage, "Research Intern → Research Assistant"
    assert_includes homepage, "**Research Assistant** at the [NUS LV Lab](https://www.lv-lab.org/nus/index.html)"
    assert_includes homepage, "Prof. [Shuicheng Yan](https://www.lv-lab.org/nus/people.html)"
  end
end
